import mongoose, { Document, Model, Schema } from 'mongoose';
import { IServicePageData } from '@/types/service-page';

export interface IServicePageDocument extends Document, IServicePageData {
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ServicePageSchema = new Schema(
  {
    hero: { type: Schema.Types.Mixed, required: true },
    coreServices: { type: Schema.Types.Mixed, required: true },
    packagesSection: { type: Schema.Types.Mixed, required: true },
    hostingSection: { type: Schema.Types.Mixed, default: {} },
    domainsSection: { type: Schema.Types.Mixed, required: true },
    whyNextjs: { type: [Schema.Types.Mixed], default: [] },
    ctaSection: { type: Schema.Types.Mixed, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true }
);

const ServicePage: Model<IServicePageDocument> =
  mongoose.models.ServicePage ||
  mongoose.model<IServicePageDocument>('ServicePage', ServicePageSchema as any);

export default ServicePage;
