'use client';

import { useRef, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Camera, RotateCw, CheckCircle2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import { usePalmStore } from '@/stores/palmStore';
import imageCompression from 'browser-image-compression';

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const { setImage, rotateImage, imageUrl, imageRotation } = usePalmStore();
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(imageUrl);

  const handleFile = useCallback(
    async (file: File) => {
      if (!file.type.startsWith('image/')) return;
      try {
        const compressed = await imageCompression(file, {
          maxSizeMB: 2,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        });
        const url = URL.createObjectURL(compressed);
        setPreviewUrl(url);
        setImage(compressed, url);
      } catch {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
        setImage(file, url);
      }
    },
    [setImage]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (e.dataTransfer.files?.[0]) {
        handleFile(e.dataTransfer.files[0]);
      }
    },
    [handleFile]
  );

  const onFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.[0]) {
        handleFile(e.target.files[0]);
      }
    },
    [handleFile]
  );

  const handleRotate = () => {
    rotateImage();
  };

  const handleConfirm = () => {
    router.push('/analyzing/');
  };

  const rotationStyle = {
    transform: `rotate(${imageRotation}deg)`,
    transition: 'transform 0.3s ease',
  };

  return (
    <div className="py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-6"
      >
        <span className="inline-block px-3 py-1 rounded-full bg-mystic-800/60 text-gold-400 text-xs font-medium mb-3">
          步骤 1/4
        </span>
        <h1 className="text-2xl font-bold text-star-50">拍摄或上传手掌照片</h1>
        <p className="text-silver-300 text-sm mt-1">手掌清晰可见，线条分明效果更佳</p>
      </motion.div>

      <AnimatePresence mode="wait">
        {!previewUrl ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={onDrop}
              className={`w-full rounded-3xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center py-16 px-6 cursor-pointer
                ${isDragging ? 'border-gold-400 bg-mystic-900/50 scale-[1.02]' : 'border-nebula bg-mystic-900/30 hover:border-gold-400/50 hover:bg-mystic-900/50'}`}
            >
              <Upload className="w-12 h-12 text-dust-400 mb-4" />
              <p className="text-silver-300 text-center">点击上传或拖拽图片</p>
              <p className="text-dust-400 text-xs mt-2">支持 JPG、PNG、WEBP，最大 10MB</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onFileChange}
              />
            </div>

            {/* Mobile camera button */}
            <button
              onClick={() => cameraInputRef.current?.click()}
              className="sm:hidden fixed bottom-6 left-4 right-4 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500 text-space-950 font-semibold rounded-full py-4 shadow-button-gold flex items-center justify-center gap-2 z-40"
            >
              <Camera className="w-5 h-5" /> 直接拍照
            </button>
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={onFileChange}
            />
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-nebula bg-space-950">
              <img
                src={previewUrl}
                alt="预览"
                className="w-full max-h-[400px] object-contain mx-auto"
                style={rotationStyle}
              />
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={handleRotate}
                  className="w-10 h-10 rounded-full bg-space-950/70 backdrop-blur-sm border border-nebula flex items-center justify-center text-silver-300 hover:text-gold-400 transition-colors"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => {
                  setPreviewUrl(null);
                  setImage(null as any, '');
                }}
              >
                重新选择
              </Button>
              <Button variant="primary" fullWidth onClick={handleConfirm} icon={<CheckCircle2 className="w-4 h-4" />}>
                确认分析
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
