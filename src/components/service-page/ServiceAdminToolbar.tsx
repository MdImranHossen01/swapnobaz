'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import {
  ShieldCheck,
  Save,
  RotateCcw,
  Sparkles,
  Loader2,
  Plus,
  Globe,
  Eye,
  CheckCircle2,
} from 'lucide-react';

interface ServiceAdminToolbarProps {
  isEditMode: boolean;
  onToggleEditMode: (val: boolean) => void;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  onSave: () => void;
  onReset: () => void;
  onRestoreDefaults: () => void;
  onAddPackage: () => void;
  onAddDomain: () => void;
  userRole?: string;
  userEmail?: string;
}

export function ServiceAdminToolbar({
  isEditMode,
  onToggleEditMode,
  isSaving,
  hasUnsavedChanges,
  onSave,
  onReset,
  onRestoreDefaults,
  onAddPackage,
  onAddDomain,
  userRole,
  userEmail,
}: ServiceAdminToolbarProps) {
  return (
    <div className="sticky top-0 z-50 w-full bg-slate-950/95 backdrop-blur-md border-b border-primary/40 shadow-2xl transition-all">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-full bg-primary/20 text-primary">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm font-black text-white">Service Page Editor</span>
                <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0">
                  {userRole === 'super_admin' ? 'Super Admin' : 'Admin'}
                </Badge>
              </div>
              {userEmail && (
                <p className="text-[10px] text-slate-300/70 hidden sm:block">{userEmail}</p>
              )}
            </div>
          </div>

          <div className="h-6 w-px bg-white/20 mx-1" />

          <div className="flex items-center gap-2 bg-slate-900 px-3 py-1 rounded-full border border-white/15">
            <Switch checked={isEditMode} onCheckedChange={onToggleEditMode} />
            <span className="text-xs font-bold text-slate-200">
              {isEditMode ? 'Edit Mode ON' : 'Preview Mode'}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isEditMode && (
            <>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onAddPackage}
                className="h-8 text-xs bg-slate-900 border-white/20 text-white hover:bg-slate-800"
              >
                <Plus className="h-3.5 w-3.5 mr-1" /> Add Package
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onAddDomain}
                className="h-8 text-xs bg-slate-900 border-white/20 text-white hover:bg-slate-800"
              >
                <Globe className="h-3.5 w-3.5 mr-1" /> Add Domain
              </Button>
            </>
          )}

          {hasUnsavedChanges ? (
            <Badge variant="destructive" className="text-[10px] animate-pulse">
              Unsaved Changes
            </Badge>
          ) : (
            <Badge className="bg-emerald-600/80 text-white text-[10px] gap-1 hidden md:inline-flex">
              <CheckCircle2 className="h-3 w-3" /> Saved
            </Badge>
          )}

          {hasUnsavedChanges && (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={onReset}
              disabled={isSaving}
              className="h-8 text-xs text-slate-300 hover:text-white hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5 mr-1" /> Discard
            </Button>
          )}

          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={onRestoreDefaults}
            disabled={isSaving}
            className="h-8 text-xs text-amber-300 hover:text-amber-200 hover:bg-amber-500/10"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1" /> Reset Default
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={onSave}
            disabled={isSaving || !hasUnsavedChanges}
            className="h-8 text-xs font-bold gap-1.5"
          >
            {isSaving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save Changes
          </Button>

          {!isEditMode && (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => onToggleEditMode(true)}
              className="h-8 text-xs"
            >
              <Eye className="h-3.5 w-3.5 mr-1" /> Edit
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
