'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';
import { AVAILABLE_ICONS, IconRenderer } from '@/components/reseller-program/IconRenderer';
import {
  ICoreServiceItem,
  ICoreServicesSection,
  IDomainExtensionItem,
  IDomainsSection,
  IHostingSection,
  IServiceCtaSection,
  IServiceHero,
  IServicePackage,
  IServicePackagesSection,
  IWhyNextjsItem,
} from '@/types/service-page';

/* 1. Hero & SEO Dialog */
export function EditServiceHeroDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: IServiceHero;
  onSave: (updated: IServiceHero) => void;
}) {
  const [form, setForm] = useState<IServiceHero>(data);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Hero &amp; SEO Metadata</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Top Badge Text</Label>
            <Input
              value={form.badgeText}
              onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>Title Prefix</Label>
              <Input
                value={form.titlePrefix}
                onChange={(e) => setForm({ ...form, titlePrefix: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Highlighted Text</Label>
              <Input
                value={form.titleHighlight}
                onChange={(e) => setForm({ ...form, titleHighlight: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Title Suffix</Label>
              <Input
                value={form.titleSuffix}
                onChange={(e) => setForm({ ...form, titleSuffix: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Primary Button Text</Label>
              <Input
                value={form.primaryBtnText}
                onChange={(e) => setForm({ ...form, primaryBtnText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Primary Button Link</Label>
              <Input
                value={form.primaryBtnLink}
                onChange={(e) => setForm({ ...form, primaryBtnLink: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Secondary Button Text</Label>
              <Input
                value={form.secondaryBtnText}
                onChange={(e) => setForm({ ...form, secondaryBtnText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Secondary Button Link</Label>
              <Input
                value={form.secondaryBtnLink}
                onChange={(e) => setForm({ ...form, secondaryBtnLink: e.target.value })}
              />
            </div>
          </div>
          <div className="pt-2 border-t space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">SEO Metadata</p>
            <div className="space-y-1.5">
              <Label>Meta Title</Label>
              <Input
                value={form.metaTitle || ''}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Meta Description</Label>
              <Textarea
                rows={2}
                value={form.metaDescription || ''}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



/* 2. Core Services Dialog */
export function EditCoreServicesDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: ICoreServicesSection;
  onSave: (updated: ICoreServicesSection) => void;
}) {
  const [form, setForm] = useState<ICoreServicesSection>(data);

  const updateItem = (idx: number, patch: Partial<ICoreServiceItem>) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Core Services Section</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Section Title</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Section Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>

          <div className="space-y-3 pt-2 border-t">
            <div className="flex items-center justify-between">
              <Label>Service Cards ({form.items.length})</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    items: [
                      ...prev.items,
                      {
                        id: `cs-${Date.now()}`,
                        icon: 'Sparkles',
                        title: 'New Service',
                        description: 'Describe your service here.',
                      },
                    ],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Card
              </Button>
            </div>
            {form.items.map((item, idx) => (
              <div key={item.id || idx} className="p-3 rounded-lg border space-y-2.5 bg-muted/20">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <IconRenderer name={item.icon} className="h-4 w-4 text-primary" />
                    <select
                      className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                      value={item.icon}
                      onChange={(e) => updateItem(idx, { icon: e.target.value })}
                    >
                      {AVAILABLE_ICONS.map((ic) => (
                        <option key={ic} value={ic}>
                          {ic}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Input
                    value={item.title}
                    onChange={(e) => updateItem(idx, { title: e.target.value })}
                    placeholder="Service Title"
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="text-destructive shrink-0"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        items: prev.items.filter((_, i) => i !== idx),
                      }))
                    }
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) => updateItem(idx, { description: e.target.value })}
                  placeholder="Service description"
                />
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



/* 3. Packages Header Dialog */
export function EditServicePackagesHeaderDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: Pick<IServicePackagesSection, 'badgeText' | 'title' | 'subtitle'>;
  onSave: (updated: Pick<IServicePackagesSection, 'badgeText' | 'title' | 'subtitle'>) => void;
}) {
  const [form, setForm] = useState(data);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Packages Header</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Badge Text</Label>
            <Input
              value={form.badgeText}
              onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Heading</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



/* 4. Package Create/Edit Dialog */
export function EditServicePackageDialog({
  open,
  onOpenChange,
  pkg,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkg: IServicePackage | null;
  onSave: (saved: IServicePackage) => void;
}) {
  const [form, setForm] = useState<IServicePackage>(() =>
    pkg || {
      id: `pkg-${Date.now()}`,
      name: '',
      badge: 'Standard',
      price: '৳4,999',
      period: 'One-Time Setup',
      description: '',
      popular: false,
      features: ['Mobile-First Responsive UI', 'SEO Ready Structure'],
      cta: 'Get Started',
      ctaLink: '/contact',
    }
  );
  const [featuresText, setFeaturesText] = useState(() =>
    ((pkg?.features) || ['Mobile-First Responsive UI', 'SEO Ready Structure']).join('\n')
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[580px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{pkg ? 'Edit Web Package' : 'Add New Web Package'}</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...form,
              features: featuresText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean),
            });
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Package Name *</Label>
              <Input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Badge Label</Label>
              <Input
                value={form.badge}
                onChange={(e) => setForm({ ...form, badge: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Price *</Label>
              <Input
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Billing Period</Label>
              <Input
                value={form.period}
                onChange={(e) => setForm({ ...form, period: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Description</Label>
            <Textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Features (1 per line)</Label>
            <Textarea
              rows={5}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Button Text</Label>
              <Input value={form.cta} onChange={(e) => setForm({ ...form, cta: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Button Link</Label>
              <Input
                value={form.ctaLink}
                onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <Switch
              checked={form.popular}
              onCheckedChange={(val) => setForm({ ...form, popular: val })}
              id="pkg-popular"
            />
            <Label htmlFor="pkg-popular" className="cursor-pointer">
              Highlight as Popular / Featured Package
            </Label>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{pkg ? 'Update Package' : 'Add Package'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* 5. Domains Section Dialog */
export function EditDomainsSectionDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: IDomainsSection;
  onSave: (updated: IDomainsSection) => void;
}) {
  const [form, setForm] = useState<IDomainsSection>(data);

  const updateItem = (idx: number, patch: Partial<IDomainExtensionItem>) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[680px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Domain Registration Section</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Badge Text</Label>
              <Input
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Section Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Section Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t">
            <div className="flex items-center justify-between">
              <Label>Domain Extensions ({form.items.length})</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    items: [
                      ...prev.items,
                      {
                        id: `dom-${Date.now()}`,
                        ext: '.info',
                        price: '৳950',
                        cycle: '/ year',
                        tag: 'Popular',
                        ctaText: 'Book Domain',
                        ctaLink: '/contact',
                      },
                    ],
                  }))
                }
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Domain
              </Button>
            </div>
            {form.items.map((item, idx) => (
              <div
                key={item.id || idx}
                className="grid grid-cols-2 sm:grid-cols-6 gap-2 p-2.5 rounded-lg border bg-muted/20 items-center"
              >
                <Input
                  value={item.ext}
                  onChange={(e) => updateItem(idx, { ext: e.target.value })}
                  placeholder=".com"
                />
                <Input
                  value={item.price}
                  onChange={(e) => updateItem(idx, { price: e.target.value })}
                  placeholder="৳1,650"
                />
                <Input
                  value={item.cycle}
                  onChange={(e) => updateItem(idx, { cycle: e.target.value })}
                  placeholder="/ year"
                />
                <Input
                  value={item.tag}
                  onChange={(e) => updateItem(idx, { tag: e.target.value })}
                  placeholder="Tag"
                />
                <Input
                  value={item.ctaText}
                  onChange={(e) => updateItem(idx, { ctaText: e.target.value })}
                  placeholder="Book Domain"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="text-destructive justify-self-end"
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      items: prev.items.filter((_, i) => i !== idx),
                    }))
                  }
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



/* 6. Why Next.js Dialog */
export function EditWhyNextjsDialog({
  open,
  onOpenChange,
  items,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: IWhyNextjsItem[];
  onSave: (updated: IWhyNextjsItem[]) => void;
}) {
  const [list, setList] = useState<IWhyNextjsItem[]>(items);

  const updateItem = (idx: number, patch: Partial<IWhyNextjsItem>) => {
    setList((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[620px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Feature Highlights</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(list);
            onOpenChange(false);
          }}
          className="space-y-3"
        >
          <div className="flex justify-end">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                setList((prev) => [
                  ...prev,
                  { id: `why-${Date.now()}`, icon: 'Zap', title: 'New Highlight', desc: 'Details...' },
                ])
              }
            >
              <Plus className="h-3.5 w-3.5 mr-1" /> Add Item
            </Button>
          </div>
          {list.map((item, idx) => (
            <div key={item.id || idx} className="p-3 rounded-lg border space-y-2 bg-muted/20">
              <div className="flex items-center gap-2">
                <select
                  className="h-8 rounded-md border border-input bg-background px-2 text-xs"
                  value={item.icon}
                  onChange={(e) => updateItem(idx, { icon: e.target.value })}
                >
                  {AVAILABLE_ICONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
                <Input
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                  placeholder="Title"
                />
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  className="text-destructive shrink-0"
                  onClick={() => setList((prev) => prev.filter((_, i) => i !== idx))}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <Textarea
                rows={2}
                value={item.desc}
                onChange={(e) => updateItem(idx, { desc: e.target.value })}
              />
            </div>
          ))}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}



/* 7. Bottom CTA Dialog */
export function EditServiceCtaDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: IServiceCtaSection;
  onSave: (updated: IServiceCtaSection) => void;
}) {
  const [form, setForm] = useState<IServiceCtaSection>(data);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Bottom Call-To-Action</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(form);
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="space-y-1.5">
            <Label>Heading</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Primary Button Text</Label>
              <Input
                value={form.primaryBtnText}
                onChange={(e) => setForm({ ...form, primaryBtnText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Primary Button Link</Label>
              <Input
                value={form.primaryBtnLink}
                onChange={(e) => setForm({ ...form, primaryBtnLink: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Secondary Button Text</Label>
              <Input
                value={form.secondaryBtnText}
                onChange={(e) => setForm({ ...form, secondaryBtnText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Secondary Button Link</Label>
              <Input
                value={form.secondaryBtnLink}
                onChange={(e) => setForm({ ...form, secondaryBtnLink: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


/* 8. Hosting Plan Dialog */
export function EditHostingSectionDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: IHostingSection;
  onSave: (updated: IHostingSection) => void;
}) {
  const [form, setForm] = useState<IHostingSection>(data);
  const [featuresText, setFeaturesText] = useState(() => (data.features || []).join('\n'));

  const updateMetric = (idx: number, field: 'value' | 'label', val: string) => {
    setForm((prev) => ({
      ...prev,
      capacityMetrics: prev.capacityMetrics.map((m, i) => (i === idx ? { ...m, [field]: val } : m)),
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[660px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Managed Cloud Hosting Section</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...form,
              features: featuresText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean),
            });
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Badge Text</Label>
              <Input
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Section Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>Plan Name</Label>
              <Input
                value={form.planName}
                onChange={(e) => setForm({ ...form, planName: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Price</Label>
              <Input
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Cycle</Label>
              <Input
                value={form.cycle}
                onChange={(e) => setForm({ ...form, cycle: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Usage Credit Note</Label>
            <Textarea
              rows={2}
              value={form.usageCreditNote}
              onChange={(e) => setForm({ ...form, usageCreditNote: e.target.value })}
            />
          </div>
          <div className="space-y-2 pt-2 border-t">
            <Label>Traffic Capacity Metrics</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {form.capacityMetrics.map((m, idx) => (
                <div key={m.id || idx} className="p-2.5 rounded-lg border bg-muted/20 space-y-1.5">
                  <Input
                    value={m.value}
                    onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                    placeholder="50K – 70K+"
                  />
                  <Input
                    value={m.label}
                    onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                    placeholder="Monthly Unique Users"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Features (1 per line)</Label>
            <Textarea
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Button Text</Label>
              <Input
                value={form.ctaText}
                onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Button Link</Label>
              <Input
                value={form.ctaLink}
                onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/* 8. Hosting Plan Dialog */
export function EditHostingSectionDialog({
  open,
  onOpenChange,
  data,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  data: IHostingSection;
  onSave: (updated: IHostingSection) => void;
}) {
  const [form, setForm] = useState<IHostingSection>(data);
  const [featuresText, setFeaturesText] = useState(() => (data.features || []).join('\n'));

  const updateMetric = (idx: number, field: 'value' | 'label', val: string) => {
    setForm((prev) => ({
      ...prev,
      capacityMetrics: prev.capacityMetrics.map((m, i) => (i === idx ? { ...m, [field]: val } : m)),
    }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[660px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Managed Cloud Hosting Section</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({
              ...form,
              features: featuresText
                .split('\n')
                .map((l) => l.trim())
                .filter(Boolean),
            });
            onOpenChange(false);
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Badge Text</Label>
              <Input
                value={form.badgeText}
                onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Section Title</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Subtitle</Label>
            <Textarea
              rows={2}
              value={form.subtitle}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label>Plan Name</Label>
              <Input
                value={form.planName}
                onChange={(e) => setForm({ ...form, planName: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Price</Label>
              <Input
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Cycle</Label>
              <Input
                value={form.cycle}
                onChange={(e) => setForm({ ...form, cycle: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Usage Credit Note</Label>
            <Textarea
              rows={2}
              value={form.usageCreditNote}
              onChange={(e) => setForm({ ...form, usageCreditNote: e.target.value })}
            />
          </div>
          <div className="space-y-2 pt-2 border-t">
            <Label>Traffic Capacity Metrics</Label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {form.capacityMetrics.map((m, idx) => (
                <div key={m.id || idx} className="p-2.5 rounded-lg border bg-muted/20 space-y-1.5">
                  <Input
                    value={m.value}
                    onChange={(e) => updateMetric(idx, 'value', e.target.value)}
                    placeholder="50K – 70K+"
                  />
                  <Input
                    value={m.label}
                    onChange={(e) => updateMetric(idx, 'label', e.target.value)}
                    placeholder="Monthly Unique Users"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Features (1 per line)</Label>
            <Textarea
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Button Text</Label>
              <Input
                value={form.ctaText}
                onChange={(e) => setForm({ ...form, ctaText: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Button Link</Label>
              <Input
                value={form.ctaLink}
                onChange={(e) => setForm({ ...form, ctaLink: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Apply Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
