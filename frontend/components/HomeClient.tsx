"use client";

import React from "react";
import { useQrGenerator } from "@/hooks/useQrGenerator";
import { useToast } from "@/hooks/useToast";
import { AdBanner468 } from "./AdBanner468";
import { AdNativeContainer } from "./AdNativeContainer";
import { FaqSection } from "./FaqSection";
import { FeaturesSection } from "./FeaturesSection";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { Navbar } from "./Navbar";
import { QrGeneratorSection } from "./QrGeneratorSection";
import { ScrollToPending } from "./ScrollToPending";
import { SideAdLayout } from "./SideAdLayout";
import { Toast } from "./Toast";

export const HomeClient: React.FC = () => {
  const { toast, showToast, dismissToast } = useToast();
  const generator = useQrGenerator({ onNotify: showToast });

  return (
    <div className="flex min-h-screen flex-col bg-brand-bg text-brand-text">
      <ScrollToPending />
      <Navbar />
      <SideAdLayout>
        <main className="flex-1">
        <HeroSection
          urlInput={generator.urlInput}
          onUrlChange={generator.setUrlInput}
          onGenerate={generator.generateFromInput}
        />

        <AdBanner468 className="pt-8" />

        <QrGeneratorSection
          urlInput={generator.urlInput}
          activeUrl={generator.activeUrl}
          customization={generator.customization}
          qrResult={generator.qrResult}
          isLoading={generator.isLoading}
          error={generator.error}
          copiedUrl={generator.copiedUrl}
          onUrlChange={generator.setUrlInput}
          onClearError={() => generator.setError("")}
          onGenerate={generator.generateFromInput}
          onUpdateCustomization={generator.updateCustomization}
          onSwapColors={generator.swapColors}
          onResetCustomization={generator.resetCustomization}
          onNewQr={generator.startNewQr}
          onCopyUrl={generator.copyOriginalUrl}
          onDownload={generator.downloadQrCode}
          onNotify={showToast}
        />

        <HowItWorksSection />
        <FeaturesSection />
        <FaqSection />

        <AdNativeContainer className="pb-12" />
        </main>
      </SideAdLayout>
      <Footer />
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
};
