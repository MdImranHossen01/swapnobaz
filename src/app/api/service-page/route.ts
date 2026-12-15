import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';
import connectToDatabase from '@/lib/db';
import ServicePage from '@/models/ServicePage';
import { DEFAULT_SERVICE_PAGE_DATA } from '@/lib/default-service-page';
import { CACHE_TAGS } from '@/lib/data-fetching';
import { auth } from '@/auth';
import { purgePathsForOrigins, getMotherOrigins } from '@/lib/cloudflareCache';

export async function GET() {
  try {
    await connectToDatabase();
    const doc = await ServicePage.findOne().sort({ updatedAt: -1 }).lean();

    if (!doc) {
      return NextResponse.json({
        success: true,
        data: DEFAULT_SERVICE_PAGE_DATA,
        isDefault: true,
      });
    }

    const mergedData = {
      hero: { ...DEFAULT_SERVICE_PAGE_DATA.hero, ...(doc.hero || {}) },
      coreServices: {
        ...DEFAULT_SERVICE_PAGE_DATA.coreServices,
        ...(doc.coreServices || {}),
        items: doc.coreServices?.items?.length
          ? doc.coreServices.items
          : DEFAULT_SERVICE_PAGE_DATA.coreServices.items,
      },
      packagesSection: {
        ...DEFAULT_SERVICE_PAGE_DATA.packagesSection,
        ...(doc.packagesSection || {}),
        items: doc.packagesSection?.items?.length
          ? doc.packagesSection.items
          : DEFAULT_SERVICE_PAGE_DATA.packagesSection.items,
      },
      hostingSection: {
        ...DEFAULT_SERVICE_PAGE_DATA.hostingSection,
        ...(doc.hostingSection || {}),
        capacityMetrics: doc.hostingSection?.capacityMetrics?.length
          ? doc.hostingSection.capacityMetrics
          : DEFAULT_SERVICE_PAGE_DATA.hostingSection.capacityMetrics,
        features: doc.hostingSection?.features?.length
          ? doc.hostingSection.features
          : DEFAULT_SERVICE_PAGE_DATA.hostingSection.features,
      },
      domainsSection: {
        ...DEFAULT_SERVICE_PAGE_DATA.domainsSection,
        ...(doc.domainsSection || {}),
        items: doc.domainsSection?.items?.length
          ? doc.domainsSection.items
          : DEFAULT_SERVICE_PAGE_DATA.domainsSection.items,
      },
      whyNextjs: doc.whyNextjs?.length ? doc.whyNextjs : DEFAULT_SERVICE_PAGE_DATA.whyNextjs,
      ctaSection: { ...DEFAULT_SERVICE_PAGE_DATA.ctaSection, ...(doc.ctaSection || {}) },
    };

    return NextResponse.json({
      success: true,
      data: mergedData,
      updatedAt: doc.updatedAt,
      isDefault: false,
    });
  } catch (error: any) {
    console.error('Error fetching service page data:', error);
    return NextResponse.json(
      { success: false, data: DEFAULT_SERVICE_PAGE_DATA, error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    const userRole = (session?.user as any)?.role;
    const userEmail = session?.user?.email?.toLowerCase();

    const isAdminOrSuperAdmin =
      userRole === 'admin' ||
      userRole === 'super_admin' ||
      userEmail === 'imranshuvo101@gmail.com';

    if (!isAdminOrSuperAdmin) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized. Admin or Super Admin permission required.' },
        { status: 401 }
      );
    }

    const body = await req.json();
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, message: 'Invalid payload.' }, { status: 400 });
    }

    await connectToDatabase();
    let doc = await ServicePage.findOne().sort({ updatedAt: -1 });

    const updatePayload: Record<string, any> = {
      updatedBy: userEmail || userRole || 'admin',
    };

    if (body.hero !== undefined) updatePayload.hero = body.hero;
    if (body.coreServices !== undefined) updatePayload.coreServices = body.coreServices;
    if (body.packagesSection !== undefined) updatePayload.packagesSection = body.packagesSection;
    if (body.hostingSection !== undefined) updatePayload.hostingSection = body.hostingSection;
    if (body.domainsSection !== undefined) updatePayload.domainsSection = body.domainsSection;
    if (body.whyNextjs !== undefined) updatePayload.whyNextjs = body.whyNextjs;
    if (body.ctaSection !== undefined) updatePayload.ctaSection = body.ctaSection;

    if (doc) {
      Object.assign(doc, updatePayload);
      await doc.save();
    } else {
      doc = await ServicePage.create({
        hero: updatePayload.hero || DEFAULT_SERVICE_PAGE_DATA.hero,
        coreServices: updatePayload.coreServices || DEFAULT_SERVICE_PAGE_DATA.coreServices,
        packagesSection: updatePayload.packagesSection || DEFAULT_SERVICE_PAGE_DATA.packagesSection,
        hostingSection: updatePayload.hostingSection || DEFAULT_SERVICE_PAGE_DATA.hostingSection,
        domainsSection: updatePayload.domainsSection || DEFAULT_SERVICE_PAGE_DATA.domainsSection,
        whyNextjs: updatePayload.whyNextjs || DEFAULT_SERVICE_PAGE_DATA.whyNextjs,
        ctaSection: updatePayload.ctaSection || DEFAULT_SERVICE_PAGE_DATA.ctaSection,
        updatedBy: updatePayload.updatedBy,
      });
    }

    try {
      revalidateTag(CACHE_TAGS.servicePage, 'max');
    } catch (tagErr) {
      console.warn('revalidateTag error:', tagErr);
    }
    revalidatePath('/service');
    await purgePathsForOrigins(getMotherOrigins(), ['/service']).catch(() => {});

    return NextResponse.json({
      success: true,
      message: 'Service page content successfully saved!',
      data: doc,
    });
  } catch (error: any) {
    console.error('Error saving service page data:', error);
    return NextResponse.json(
      { success: false, message: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export const PATCH = POST;
