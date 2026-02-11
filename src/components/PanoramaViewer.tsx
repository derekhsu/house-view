import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import 'pannellum/build/pannellum.css';
import 'pannellum';

interface HotSpot {
  pitch: number;
  yaw: number;
  type: 'scene' | 'info';
  text: string;
  sceneId?: string;
  URL?: string;
}

interface SceneConfig {
  title?: string;
  author?: string;
  panorama: string;
  type?: 'equirectangular' | 'cubemap' | 'multires';
  hotSpots?: HotSpot[];
}

interface PanoramaViewerProps {
  scenes: Record<string, SceneConfig>;
  firstScene: string;
  sceneFadeDuration?: number;
  autoLoad?: boolean;
  isFullscreen?: boolean;
  onSceneChange?: (sceneId: string) => void;
}

export interface PanoramaViewerRef {
  loadScene: (sceneId: string) => void;
}

const PanoramaViewer = forwardRef<PanoramaViewerRef, PanoramaViewerProps>(({
  scenes,
  firstScene,
  sceneFadeDuration = 1000,
  autoLoad = true,
  isFullscreen = false,
  onSceneChange,
}, ref) => {
  const viewerRef = useRef<HTMLDivElement>(null);
  const viewerInstance = useRef<any>(null);
  const onSceneChangeRef = useRef(onSceneChange);

  // 更新 callback ref
  useEffect(() => {
    onSceneChangeRef.current = onSceneChange;
  }, [onSceneChange]);

  // 暴露 loadScene 方法給父組件
  useImperativeHandle(ref, () => ({
    loadScene: (sceneId: string) => {
      console.log('PanoramaViewer: loadScene called with', sceneId);
      if (viewerInstance.current) {
        viewerInstance.current.loadScene(sceneId);
      } else {
        console.warn('PanoramaViewer: viewerInstance is not ready yet');
      }
    },
  }));

  useEffect(() => {
    let timer: any;
    let resizeObserver: ResizeObserver | null = null;
    
    // 如果已經有實例，不要重複建立 (除非場景配置變了)
    if (viewerInstance.current) return;

    if (viewerRef.current && window.pannellum) {
      // 延遲初始化以確保容器尺寸已正確套用
      timer = setTimeout(() => {
        if (!viewerRef.current) return;
        
        console.log('PanoramaViewer: Initializing viewer');
        const config: any = {
          default: {
            firstScene,
            sceneFadeDuration,
            autoLoad,
            showFullscreenCtrl: false,
            hotSpotDebug: true, // 開啟偵錯模式
          },
          scenes,
        };

        viewerInstance.current = window.pannellum.viewer(viewerRef.current, config);
        
        // 強制執行一次 resize 以解決 0px 報錯問題
        setTimeout(() => {
          if (viewerInstance.current) viewerInstance.current.resize();
        }, 50);

        // 監聽場景變更事件 (當點擊熱點時觸發)
        viewerInstance.current.on('scenechange', (newSceneId: string) => {
          if (onSceneChangeRef.current) {
            onSceneChangeRef.current(newSceneId);
          }
        });

        // 監測容器大小變化並自動 resize
        resizeObserver = new ResizeObserver(() => {
          if (viewerInstance.current) {
            viewerInstance.current.resize();
          }
        });
        resizeObserver.observe(viewerRef.current);
      }, 100);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (resizeObserver) resizeObserver.disconnect();
      // 注意：這裡先不要主動 destroy，除非組件被卸載，
      // 以避免在 React 頻繁 render 時造成閃爍。
    };
  }, [scenes, firstScene, sceneFadeDuration, autoLoad]); // 移除對 onSceneChange 的依賴

  // 當組件真的卸載時才銷毀
  useEffect(() => {
    return () => {
      if (viewerInstance.current) {
        console.log('PanoramaViewer: Destroying viewer');
        viewerInstance.current.destroy();
        viewerInstance.current = null;
      }
    };
  }, []);

  return (
    <div className="relative w-full group" style={{ height: isFullscreen ? '100vh' : '600px' }}>
      <div
        ref={viewerRef}
        style={{ width: '100%', height: '100%', backgroundColor: '#0f172a' }}
        className="rounded-xl overflow-hidden shadow-2xl transition-all duration-500"
      />
    </div>
  );
});

export default PanoramaViewer;
