"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  buildDownloadFilename,
  generateQrCodeApi,
  validateUrlClient,
} from "@/services/qrApi";
import type {
  GeneratedQrData,
  QrCustomization,
  ToastVariant,
} from "@/types/qr";

export const DEFAULT_CUSTOMIZATION: QrCustomization = {
  size: 512,
  foregroundColor: "#000000",
  backgroundColor: "#FFFFFF",
  errorCorrectionLevel: "H",
  margin: 2,
  format: "png",
  style: "square",
};

interface UseQrGeneratorOptions {
  onNotify: (message: string, variant?: ToastVariant) => void;
}

export const useQrGenerator = ({ onNotify }: UseQrGeneratorOptions) => {
  const [urlInput, setUrlInput] = useState<string>("");
  const [activeUrl, setActiveUrl] = useState<string>("");
  const [customization, setCustomization] = useState<QrCustomization>(DEFAULT_CUSTOMIZATION);
  const [qrResult, setQrResult] = useState<GeneratedQrData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);

  const abortRef = useRef<AbortController | null>(null);
  const skipNextEffectRef = useRef<boolean>(false);

  const runGeneration = useCallback(
    async (
      targetUrl: string,
      options: QrCustomization,
      notifySuccess: boolean,
    ): Promise<boolean> => {
      const check = validateUrlClient(targetUrl);
      if (!check.valid) {
        setError(check.error);
        return false;
      }

      abortRef.current ? abortRef.current.abort() : undefined;
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError("");

      try {
        const result = await generateQrCodeApi(
          {
            url: check.normalized,
            ...options,
          },
          controller.signal,
        );

        setQrResult(result);
        setActiveUrl(check.normalized);
        if (notifySuccess) {
          // Only explicit Generate clicks are counted (not live preview refreshes). Never send the URL.
          trackEvent("generate_qr", {
            qr_size: options.size,
            qr_style: options.style,
            qr_error_correction: options.errorCorrectionLevel,
            qr_format: options.format,
          });
          onNotify("QR code generated successfully.", "success");
        }
        return true;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return false;
        }
        const message = err instanceof Error ? err.message : "Failed to generate QR code.";
        setError(message);
        onNotify(message, "error");
        return false;
      } finally {
        abortRef.current === controller ? setIsLoading(false) : undefined;
      }
    },
    [onNotify],
  );

  const generateFromInput = useCallback(
    async (explicitUrl?: string): Promise<boolean> => {
      const candidate = explicitUrl ?? urlInput;
      explicitUrl !== undefined ? setUrlInput(explicitUrl) : undefined;
      skipNextEffectRef.current = true;
      return runGeneration(candidate, customization, true);
    },
    [customization, runGeneration, urlInput],
  );

  useEffect(() => {
    if (!activeUrl) {
      return;
    }

    if (skipNextEffectRef.current) {
      skipNextEffectRef.current = false;
      return;
    }

    const timer = setTimeout(() => {
      void runGeneration(activeUrl, customization, false);
    }, 260);

    return () => clearTimeout(timer);
  }, [activeUrl, customization, runGeneration]);

  useEffect(() => {
    return () => {
      abortRef.current ? abortRef.current.abort() : undefined;
    };
  }, []);

  const updateCustomization = useCallback(<K extends keyof QrCustomization>(
    key: K,
    value: QrCustomization[K],
  ) => {
    setCustomization((prev) => ({ ...prev, [key]: value }));
  }, []);

  const swapColors = useCallback(() => {
    setCustomization((prev) => ({
      ...prev,
      foregroundColor: prev.backgroundColor,
      backgroundColor: prev.foregroundColor,
    }));
  }, []);

  const resetCustomization = useCallback(() => {
    setCustomization(DEFAULT_CUSTOMIZATION);
    onNotify("Customization reset to defaults.", "info");
  }, [onNotify]);

  const startNewQr = useCallback(() => {
    abortRef.current ? abortRef.current.abort() : undefined;
    setUrlInput("");
    setActiveUrl("");
    setQrResult(null);
    setError("");
    setIsLoading(false);
    setCustomization(DEFAULT_CUSTOMIZATION);
    onNotify("Ready for a new QR code.", "info");
  }, [onNotify]);

  const copyOriginalUrl = useCallback(async () => {
    const value = qrResult?.originalUrl ?? activeUrl;
    if (!value) {
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      setCopiedUrl(true);
      onNotify("URL copied to clipboard.", "success");
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      onNotify("Could not copy URL. Please copy it manually.", "error");
    }
  }, [activeUrl, onNotify, qrResult]);

  const downloadQrCode = useCallback(async () => {
    if (!activeUrl) {
      setError("Generate a QR code first before downloading.");
      return;
    }

    try {
      const needsFreshFetch =
        !qrResult ||
        qrResult.format !== customization.format ||
        qrResult.size !== customization.size ||
        qrResult.foregroundColor.toUpperCase() !== customization.foregroundColor.toUpperCase() ||
        qrResult.backgroundColor.toUpperCase() !== customization.backgroundColor.toUpperCase() ||
        qrResult.errorCorrectionLevel !== customization.errorCorrectionLevel ||
        qrResult.margin !== customization.margin ||
        qrResult.style !== customization.style;

      const dataToDownload = needsFreshFetch
        ? await generateQrCodeApi({ url: activeUrl, ...customization })
        : qrResult;

      needsFreshFetch ? setQrResult(dataToDownload) : undefined;

      const filename = buildDownloadFilename(
        dataToDownload.originalUrl,
        dataToDownload.size,
        dataToDownload.format,
      );

      const link = document.createElement("a");
      link.href = dataToDownload.imageData;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      trackEvent("download_qr", {
        file_format: dataToDownload.format,
        qr_size: dataToDownload.size,
        qr_style: dataToDownload.style,
      });
      onNotify(`Downloaded ${filename}`, "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to download QR code.";
      onNotify(message, "error");
    }
  }, [activeUrl, customization, onNotify, qrResult]);

  return {
    urlInput,
    setUrlInput,
    activeUrl,
    customization,
    qrResult,
    isLoading,
    error,
    setError,
    copiedUrl,
    generateFromInput,
    updateCustomization,
    swapColors,
    resetCustomization,
    startNewQr,
    copyOriginalUrl,
    downloadQrCode,
  };
};
