import { useState } from 'react';
import { Box, Clock, Package, CheckCircle, X } from 'lucide-react';

interface Model {
  id: number;
  name: string;
  source: string;
  printTime: string;
  material: string;
  materialAmount: string;
}

const models: Model[] = [
  { id: 1, name: '可动小鲨鱼', source: 'MakerWorld', printTime: '约3小时20分钟', material: 'PLA', materialAmount: '150g' },
  { id: 2, name: '机械齿轮组', source: 'Thingiverse', printTime: '约5小时15分钟', material: 'PETG', materialAmount: '280g' },
  { id: 3, name: '简约花瓶', source: 'MyMiniFactory', printTime: '约4小时30分钟', material: 'PLA', materialAmount: '220g' },
  { id: 4, name: '手机支架', source: 'MakerWorld', printTime: '约2小时10分钟', material: 'PLA', materialAmount: '80g' },
  { id: 5, name: '钥匙收纳盒', source: 'Printables', printTime: '约6小时', material: 'PETG', materialAmount: '320g' },
  { id: 6, name: '桌面笔筒', source: 'Thingiverse', printTime: '约3小时45分钟', material: 'PLA', materialAmount: '180g' },
  { id: 7, name: '齿轮传动模型', source: 'MakerWorld', printTime: '约8小时', material: 'ABS', materialAmount: '450g' },
  { id: 8, name: '植物盆栽托盘', source: 'MyMiniFactory', printTime: '约2小时50分钟', material: 'PLA', materialAmount: '120g' },
];

interface ModelDetailModalProps {
  isOpen: boolean;
  model: Model | null;
  onClose: () => void;
}

function ModelDetailModal({ isOpen, model, onClose }: ModelDetailModalProps) {
  const [sent, setSent] = useState(false);

  if (!isOpen || !model) return null;

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <div className="bg-white dark:bg-[#1C1C1E] w-full max-w-lg rounded-t-2xl p-6 pb-8 animate-slide-up shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-black dark:text-white">{model.name}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-gray-200 dark:bg-white/10 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-white/20 transition-colors">
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        <div className="aspect-square bg-gray-200 dark:bg-gray-800 rounded-xl mb-4 flex items-center justify-center">
          <Box className="w-20 h-20 text-gray-400 dark:text-gray-600" />
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#007AFF]" />
            </div>
            <div>
              <p className="text-xs text-[#6C6C70] dark:text-gray-500">打印时长</p>
              <p className="text-sm font-medium text-black dark:text-white">{model.printTime}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#007AFF]/10 dark:bg-[#007AFF]/20 flex items-center justify-center">
              <Package className="w-5 h-5 text-[#007AFF]" />
            </div>
            <div>
              <p className="text-xs text-[#6C6C70] dark:text-gray-500">耗材用量</p>
              <p className="text-sm font-medium text-black dark:text-white">{model.materialAmount} ({model.material})</p>
            </div>
          </div>

          <div className="pt-3 border-t border-black/10 dark:border-white/10">
            <p className="text-xs text-[#6C6C70] dark:text-gray-500">来源</p>
            <p className="text-sm font-medium text-black dark:text-white">{model.source}</p>
          </div>
        </div>

        {sent ? (
          <div className="flex items-center justify-center gap-2 py-4 bg-green-500/10 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-xl">
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">已发送到打印机</span>
          </div>
        ) : (
          <button
            onClick={handleSend}
            className="w-full py-4 rounded-[20px] bg-[#007AFF] text-white font-semibold text-lg hover:bg-[#0066CC] transition-colors"
          >
            发送到打印机
          </button>
        )}
      </div>
    </div>
  );
}

export function ModelsPage() {
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);

  return (
    <div className="min-h-screen bg-white dark:bg-black pb-20 transition-colors duration-300">
      <div className="p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-black dark:text-white">模型库</h1>
          <p className="text-sm text-[#6C6C70] dark:text-gray-400 mt-1">浏览和管理 3D 打印模型</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {models.map((model) => (
            <button
              key={model.id}
              onClick={() => setSelectedModel(model)}
              className="bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-xl overflow-hidden group hover:bg-gray-200 dark:hover:bg-[#2C2C2E] transition-colors"
            >
              <div className="aspect-square bg-gray-300 dark:bg-gray-800 flex items-center justify-center relative overflow-hidden">
                <Box className="w-12 h-12 text-gray-400 dark:text-gray-600 group-hover:text-gray-500 dark:group-hover:text-gray-500 transition-colors" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-3">
                <h3 className="font-semibold text-black dark:text-white text-sm truncate">{model.name}</h3>
                <p className="text-xs text-[#6C6C70] dark:text-gray-400 mt-1">{model.source}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ModelDetailModal
        isOpen={!!selectedModel}
        model={selectedModel}
        onClose={() => setSelectedModel(null)}
      />
    </div>
  );
}

export default ModelsPage;
