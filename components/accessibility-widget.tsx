'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { 
  Accessibility, 
  Type, 
  Contrast, 
  Eye, 
  MousePointerClick,
  Keyboard,
  Volume2,
  Maximize2,
  Minus,
  Plus,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccessibilitySettings {
  fontSize: number; // percentage
  contrast: 'normal' | 'high';
  textSpacing: boolean;
  colorBlind: 'none' | 'protanopia' | 'deuteranopia' | 'tritanopia';
  reduceMotion: boolean;
  highlightFocus: boolean;
  readingGuide: boolean;
  screenReader: boolean;
  largeCursor: boolean;
}

const defaultSettings: AccessibilitySettings = {
  fontSize: 100,
  contrast: 'normal',
  textSpacing: false,
  colorBlind: 'none',
  reduceMotion: false,
  highlightFocus: true,
  readingGuide: false,
  screenReader: false,
  largeCursor: false,
};

export function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings, setSettings] = useState<AccessibilitySettings>(defaultSettings);
  const [isMinimized, setIsMinimized] = useState(false);
  const readingGuideRef = useRef<{
    element: HTMLDivElement | null;
    updateHandler: ((e: MouseEvent) => void) | null;
    hideHandler: (() => void) | null;
  }>({ element: null, updateHandler: null, hideHandler: null });

  // Apply settings to document
  const applySettings = (newSettings: AccessibilitySettings) => {
    const root = document.documentElement;
    const html = document.documentElement;
    
    // Font size - apply to root as a multiplier (not percentage)
    // Store as a number so CSS calc can use it properly
    root.style.setProperty('--accessibility-font-size', `${newSettings.fontSize / 100}`);
    
    // Contrast
    if (newSettings.contrast === 'high') {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Text spacing
    if (newSettings.textSpacing) {
      root.classList.add('increased-spacing');
    } else {
      root.classList.remove('increased-spacing');
    }
    
    // Color blind modes - apply to html element
    html.classList.remove('protanopia', 'deuteranopia', 'tritanopia');
    if (newSettings.colorBlind !== 'none') {
      html.classList.add(newSettings.colorBlind);
    }
    
    // Reduce motion
    if (newSettings.reduceMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
    
    // Highlight focus
    if (newSettings.highlightFocus) {
      root.classList.add('highlight-focus');
    } else {
      root.classList.remove('highlight-focus');
    }
    
    // Reading guide
    if (newSettings.readingGuide) {
      enableReadingGuide();
    } else {
      disableReadingGuide();
    }
    
    // Screen reader announcements
    if (newSettings.screenReader) {
      root.setAttribute('aria-live', 'polite');
      root.setAttribute('aria-atomic', 'true');
    } else {
      root.removeAttribute('aria-live');
      root.removeAttribute('aria-atomic');
    }
    
    // Large cursor
    if (newSettings.largeCursor) {
      root.classList.add('large-cursor');
    } else {
      root.classList.remove('large-cursor');
    }
  };

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    applySettings(newSettings);
    localStorage.setItem('accessibility-settings', JSON.stringify(newSettings));
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    applySettings(defaultSettings);
    localStorage.removeItem('accessibility-settings');
  };

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const loadedSettings = { ...defaultSettings, ...parsed };
        setSettings(loadedSettings);
        // Apply settings after state is set
        setTimeout(() => applySettings(loadedSettings), 0);
      } catch {
        // Silently handle parse errors
      }
    } else {
      // Apply default settings on mount
      applySettings(defaultSettings);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reading guide functionality
  const enableReadingGuide = () => {
    // First disable any existing reading guide to avoid duplicates
    disableReadingGuide();
    
    const guide = document.createElement('div');
    guide.id = 'reading-guide';
    guide.className = 'reading-guide';
    guide.setAttribute('aria-hidden', 'true');
    document.body.appendChild(guide);
    
    const updateGuide = (e: MouseEvent) => {
      if (guide && guide.parentNode) {
        guide.style.top = `${e.clientY - 1}px`;
        guide.style.display = 'block';
      }
    };
    
    const hideGuide = () => {
      if (guide && guide.parentNode) {
        guide.style.display = 'none';
      }
    };
    
    // Store references for cleanup
    readingGuideRef.current = {
      element: guide,
      updateHandler: updateGuide,
      hideHandler: hideGuide,
    };
    
    document.addEventListener('mousemove', updateGuide);
    document.addEventListener('mouseleave', hideGuide);
  };

  const disableReadingGuide = () => {
    const { element, updateHandler, hideHandler } = readingGuideRef.current;
    
    // Remove event listeners
    if (updateHandler) {
      document.removeEventListener('mousemove', updateHandler);
    }
    if (hideHandler) {
      document.removeEventListener('mouseleave', hideHandler);
    }
    
    // Remove DOM element
    if (element && element.parentNode) {
      element.remove();
    }
    
    // Clear references
    readingGuideRef.current = { element: null, updateHandler: null, hideHandler: null };
  };


  // Cleanup reading guide on unmount
  useEffect(() => {
    return () => {
      disableReadingGuide();
    };
  }, []);

  // Prevent body scroll when modal is open - improved version
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position before locking
      const scrollY = window.scrollY;
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      
      // Apply scroll lock immediately
      document.documentElement.style.scrollBehavior = 'auto';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
      
      return () => {
        // Restore everything
        const bodyTop = document.body.style.top;
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.left = '';
        document.body.style.right = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = '';
        document.documentElement.style.scrollBehavior = '';
        
        // Restore scroll position
        if (bodyTop) {
          const scrollY = parseInt(bodyTop || '0', 10) * -1;
          window.scrollTo({ top: scrollY, behavior: 'auto' });
        }
      };
    }
  }, [isOpen]);

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen} modal={true}>
        <DialogTrigger asChild>
          <Button
            className={cn(
              'fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 touch-target',
              'bg-primary text-primary-foreground hover:bg-primary/90',
              'focus-visible:ring-4 focus-visible:ring-primary/50'
            )}
            aria-label="Open accessibility options"
            title="Accessibility Options"
          >
            <Accessibility className="h-6 w-6" />
            <span className="sr-only">Accessibility Options</span>
          </Button>
        </DialogTrigger>
        <DialogContent 
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          onOpenAutoFocus={(e) => {
            e.preventDefault();
          }}
          onInteractOutside={(e) => {
            // Prevent closing when interacting with the trigger button
            const target = e.target as HTMLElement;
            if (target.closest('[data-slot="dialog-trigger"]')) {
              e.preventDefault();
            }
          }}
        >
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Accessibility className="h-6 w-6 text-primary" />
                <DialogTitle className="text-2xl">Accessibility Options</DialogTitle>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? 'Expand' : 'Minimize'}
              >
                {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
              </Button>
            </div>
            <DialogDescription>
              Customize your browsing experience to meet your accessibility needs. All settings are saved automatically.
            </DialogDescription>
          </DialogHeader>

          {!isMinimized && (
            <div className="space-y-6 py-4">
              {/* Font Size */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Type className="h-5 w-5 text-primary" />
                    <label htmlFor="font-size" className="text-base font-medium">
                      Font Size
                    </label>
                  </div>
                  <span className="text-sm text-muted-foreground">{settings.fontSize}%</span>
                </div>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateSetting('fontSize', Math.max(50, settings.fontSize - 10))}
                    aria-label="Decrease font size"
                    className="touch-target"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <input
                    id="font-size"
                    type="range"
                    min="50"
                    max="200"
                    step="10"
                    value={settings.fontSize}
                    onChange={(e) => updateSetting('fontSize', parseInt(e.target.value))}
                    className="flex-1 h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary"
                    aria-label="Font size slider"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => updateSetting('fontSize', Math.min(200, settings.fontSize + 10))}
                    aria-label="Increase font size"
                    className="touch-target"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Adjust the size of text throughout the site. Range: 50% to 200%
                </p>
              </div>

              <Separator />

              {/* Contrast */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Contrast className="h-5 w-5 text-primary" />
                  <label htmlFor="contrast" className="text-base font-medium">
                    Contrast Mode
                  </label>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant={settings.contrast === 'normal' ? 'default' : 'outline'}
                    onClick={() => updateSetting('contrast', 'normal')}
                    className="flex-1 touch-target"
                    aria-pressed={settings.contrast === 'normal'}
                  >
                    Normal
                  </Button>
                  <Button
                    variant={settings.contrast === 'high' ? 'default' : 'outline'}
                    onClick={() => updateSetting('contrast', 'high')}
                    className="flex-1 touch-target"
                    aria-pressed={settings.contrast === 'high'}
                  >
                    High Contrast
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  High contrast mode increases the difference between text and background colors for better visibility.
                </p>
              </div>

              <Separator />

              {/* Text Spacing */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Type className="h-5 w-5 text-primary" />
                    <label htmlFor="text-spacing" className="text-base font-medium">
                      Increased Text Spacing
                    </label>
                  </div>
                  <input
                    id="text-spacing"
                    type="checkbox"
                    checked={settings.textSpacing}
                    onChange={(e) => updateSetting('textSpacing', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable increased text spacing"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Increases spacing between words, letters, and lines for easier reading.
                </p>
              </div>

              <Separator />

              {/* Color Blind Modes */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-primary" />
                  <label htmlFor="color-blind" className="text-base font-medium">
                    Color Blindness Support
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: 'none', label: 'None' },
                    { value: 'protanopia', label: 'Protanopia' },
                    { value: 'deuteranopia', label: 'Deuteranopia' },
                    { value: 'tritanopia', label: 'Tritanopia' },
                  ].map((option) => (
                    <Button
                      key={option.value}
                      variant={settings.colorBlind === option.value ? 'default' : 'outline'}
                      onClick={() => updateSetting('colorBlind', option.value as AccessibilitySettings['colorBlind'])}
                      className="touch-target"
                      aria-pressed={settings.colorBlind === option.value}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  Adjust colors to accommodate different types of color blindness.
                </p>
              </div>

              <Separator />

              {/* Reduce Motion */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <RotateCcw className="h-5 w-5 text-primary" />
                    <label htmlFor="reduce-motion" className="text-base font-medium">
                      Reduce Motion
                    </label>
                  </div>
                  <input
                    id="reduce-motion"
                    type="checkbox"
                    checked={settings.reduceMotion}
                    onChange={(e) => updateSetting('reduceMotion', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable reduce motion"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Minimizes animations and transitions for users sensitive to motion.
                </p>
              </div>

              <Separator />

              {/* Highlight Focus */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MousePointerClick className="h-5 w-5 text-primary" />
                    <label htmlFor="highlight-focus" className="text-base font-medium">
                      Enhanced Focus Indicators
                    </label>
                  </div>
                  <input
                    id="highlight-focus"
                    type="checkbox"
                    checked={settings.highlightFocus}
                    onChange={(e) => updateSetting('highlightFocus', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable enhanced focus indicators"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Makes keyboard focus indicators more visible with thicker outlines and higher contrast.
                </p>
              </div>

              <Separator />

              {/* Reading Guide */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Maximize2 className="h-5 w-5 text-primary" />
                    <label htmlFor="reading-guide" className="text-base font-medium">
                      Reading Guide
                    </label>
                  </div>
                  <input
                    id="reading-guide"
                    type="checkbox"
                    checked={settings.readingGuide}
                    onChange={(e) => updateSetting('readingGuide', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable reading guide"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Displays a horizontal line that follows your cursor to help track reading position.
                </p>
              </div>

              <Separator />

              {/* Screen Reader */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-5 w-5 text-primary" />
                    <label htmlFor="screen-reader" className="text-base font-medium">
                      Screen Reader Optimizations
                    </label>
                  </div>
                  <input
                    id="screen-reader"
                    type="checkbox"
                    checked={settings.screenReader}
                    onChange={(e) => updateSetting('screenReader', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable screen reader optimizations"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Enhances screen reader announcements and improves semantic structure.
                </p>
              </div>

              <Separator />

              {/* Large Cursor */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MousePointerClick className="h-5 w-5 text-primary" />
                    <label htmlFor="large-cursor" className="text-base font-medium">
                      Large Cursor
                    </label>
                  </div>
                  <input
                    id="large-cursor"
                    type="checkbox"
                    checked={settings.largeCursor}
                    onChange={(e) => updateSetting('largeCursor', e.target.checked)}
                    className="w-5 h-5 rounded border-foreground/20 accent-primary cursor-pointer touch-target"
                    aria-label="Enable large cursor"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Increases cursor size for better visibility.
                </p>
              </div>

              <Separator />

              {/* Keyboard Shortcuts Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Keyboard className="h-5 w-5 text-primary" />
                  <label className="text-base font-medium">
                    Keyboard Shortcuts
                  </label>
                </div>
                <div className="text-sm text-muted-foreground space-y-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">Ctrl</kbd>
                    <span>+</span>
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">↑</kbd>
                    <span>- Previous page</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">Ctrl</kbd>
                    <span>+</span>
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">↓</kbd>
                    <span>- Next page</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">Tab</kbd>
                    <span>- Navigate elements</span>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono">Esc</kbd>
                    <span>- Close dialogs</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Reset Button */}
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={resetSettings}
                  className="touch-target"
                  aria-label="Reset all accessibility settings to default"
                >
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Reset All Settings
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
