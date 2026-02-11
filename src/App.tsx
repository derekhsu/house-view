import { useState, useRef, useCallback } from 'react';
import { Maximize2, Home, Info, X, MapPin } from 'lucide-react';
import PanoramaViewer from '@/components/PanoramaViewer';
import type { PanoramaViewerRef } from '@/components/PanoramaViewer';
import livingRoomImg from '@/assets/panorama/living_room.png';
import readingRoomImg from '@/assets/panorama/reading_room.png';

// 定義場景配置 (放在組件外以維持引用穩定)
const TOUR_CONFIG = {
  livingRoom: {
    title: '溫馨客廳',
    author: 'House View Design',
    type: 'equirectangular' as const,
    panorama: livingRoomImg,
    hotSpots: [
      {
        pitch: -3.02,
        yaw: 37.95,
        type: 'scene' as const,
        text: '進入書房',
        sceneId: 'readingRoom',
      },
    ],
  },
  readingRoom: {
    title: '質感書房',
    author: 'House View Design',
    type: 'equirectangular' as const,
    panorama: readingRoomImg,
    hotSpots: [
      {
        pitch: -4.47,
        yaw: -10.47,
        type: 'scene' as const,
        text: '回到客廳',
        sceneId: 'livingRoom',
      },
    ],
  },
};

function App() {
  const [fullscreen, setFullscreen] = useState(false);
  const [currentScene, setCurrentScene] = useState('livingRoom');
  const viewerRef = useRef<PanoramaViewerRef>(null);

  const handleSceneChange = useCallback((sceneId: string) => {
    setCurrentScene(sceneId);
  }, []);

  const quickSwitch = (sceneId: string) => {
    if (viewerRef.current) {
      viewerRef.current.loadScene(sceneId);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 md:p-8">
      {/* 標題列 */}
      <header className="w-full max-w-6xl mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            <Home className="text-blue-600" />
            House View 360
          </h1>
          <p className="text-slate-500 mt-1">現代建案室內裝潢展示系統</p>
        </div>
        <div className="hidden md:flex gap-4">
           <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors">
              <Info size={18} />
              <span>專案資訊</span>
           </button>
        </div>
      </header>

      <main className="w-full max-w-6xl flex-1 flex flex-col gap-6">
        {/* 主要展示區域 */}
        <section className={`flex-1 min-h-[500px] md:min-h-[600px] overflow-hidden shadow-2xl bg-white border border-slate-100 transition-all duration-500 ${fullscreen ? 'fixed inset-0 z-50 p-0 rounded-none' : 'relative rounded-2xl'}`}>
           
           {/* 自定義控制按鈕 */}
           <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <button
                  onClick={() => setFullscreen(!fullscreen)}
                  className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-all active:scale-95 text-slate-800"
                  title={fullscreen ? "退出全螢幕" : "放大至全螢幕"}
                >
                  {fullscreen ? <X size={24} /> : <Maximize2 size={24} />}
                </button>
           </div>

           <div className="w-full h-full">
              <PanoramaViewer
                ref={viewerRef}
                scenes={TOUR_CONFIG}
                firstScene="livingRoom"
                sceneFadeDuration={800}
                isFullscreen={fullscreen}
                onSceneChange={handleSceneChange}
              />
           </div>
        </section>

        {/* 場景快速切換 */}
        <div className="flex gap-4 overflow-x-auto pb-2">
            <button 
              onClick={() => quickSwitch('livingRoom')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 whitespace-nowrap ${
                currentScene === 'livingRoom' 
                ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <MapPin size={16} className={currentScene === 'livingRoom' ? 'animate-bounce' : ''} />
              <span className="text-sm font-semibold">客廳</span>
            </button>

            <button 
              onClick={() => quickSwitch('readingRoom')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 whitespace-nowrap ${
                currentScene === 'readingRoom' 
                ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105' 
                : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:bg-blue-50'
              }`}
            >
              <MapPin size={16} className={currentScene === 'readingRoom' ? 'animate-bounce' : ''} />
              <span className="text-sm font-semibold">書房</span>
            </button>
        </div>

        {/* 資訊卡片區 */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <h3 className="font-semibold text-lg mb-2 text-slate-800 flex items-center gap-2">
                 <div className="w-2 h-6 bg-blue-500 rounded-full" />
                 空間導覽
               </h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                 點擊畫面中的熱點圖標即可在不同房間之間切換，感受完整的空間佈局。
               </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <h3 className="font-semibold text-lg mb-2 text-slate-800 flex items-center gap-2">
                 <div className="w-2 h-6 bg-emerald-500 rounded-full" />
                 互動說明
               </h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                 滑鼠左鍵拖曳可旋轉視角，滾輪可放大縮小，點擊「放大至全螢幕」獲得最佳體驗。
               </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
               <h3 className="font-semibold text-lg mb-2 text-slate-800 flex items-center gap-2">
                 <div className="w-2 h-6 bg-amber-500 rounded-full" />
                 技術細節
               </h3>
               <p className="text-slate-600 text-sm leading-relaxed">
                 採用高品質全景渲染技術，支援跨平台瀏覽，提供流暢的虛擬看屋體驗。
               </p>
            </div>
        </section>
      </main>

      <footer className="mt-auto py-8 text-slate-400 text-sm border-t border-slate-200 w-full text-center">
        © 2026 House View 360 - 您的空間展示專家
      </footer>
    </div>
  );
}

export default App;
