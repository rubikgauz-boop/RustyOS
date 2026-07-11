import React, { useState, useEffect } from 'react';
import { 
  Folder, File, FolderPlus, FilePlus, Trash2, ArrowLeft, 
  Search, HardDrive, AlertCircle, FileText, ChevronRight, HelpCircle 
} from 'lucide-react';

interface FSNode {
  id: string;
  name: string;
  type: 'file' | 'dir';
  parentId: string | null; // null for root
  extension?: string; // only for file
  size?: string;
  content?: string;
  createdAt: string;
}

const initialFileSystem: FSNode[] = [
  // Root level folders
  { id: 'dir-etc', name: 'etc', type: 'dir', parentId: null, createdAt: '2026-07-11 00:00:00' },
  { id: 'dir-usr', name: 'usr', type: 'dir', parentId: null, createdAt: '2026-07-11 00:00:00' },
  { id: 'dir-home', name: 'home', type: 'dir', parentId: null, createdAt: '2026-07-11 00:00:00' },

  // Inside etc
  { id: 'file-hosts', name: 'hosts', type: 'file', parentId: 'dir-etc', extension: '.txt', size: '1.2 KB', content: '127.0.0.1 localhost\n192.168.1.1 rustyos-gateway\n10.0.0.4 kiwix-central-server', createdAt: '2026-07-11 00:05:00' },

  // Inside usr
  { id: 'dir-usr-share', name: 'share', type: 'dir', parentId: 'dir-usr', createdAt: '2026-07-11 00:00:00' },
  // Inside usr/share
  { id: 'dir-usr-share-kiwix', name: 'kiwix', type: 'dir', parentId: 'dir-usr-share', createdAt: '2026-07-11 00:01:00' },
  // Inside usr/share/kiwix
  { id: 'file-wiki-med', name: 'wikipedia_vi_medicine', type: 'file', parentId: 'dir-usr-share-kiwix', extension: '.zim', size: '245.8 MB', content: '[Kiwix Compressed Archive - ZIM Format]\nWikipedia Vietnamese Medical Knowledge Database (offline-ready).\nLập chỉ mục: 14,200 bài viết sơ cấp cứu dã chiến.', createdAt: '2026-07-11 00:10:00' },
  { id: 'file-wikihow', name: 'wikihow_vi_survival', type: 'file', parentId: 'dir-usr-share-kiwix', extension: '.zim', size: '1.2 GB', content: '[Kiwix Compressed Archive - ZIM Format]\nWikiHow Vietnamese Emergency and Survival Skills.\nChứa hướng dẫn từng bước bằng đồ họa vector nén thô.', createdAt: '2026-07-11 00:11:00' },

  // Inside home
  { id: 'dir-home-rescue', name: 'rescue', type: 'dir', parentId: 'dir-home', createdAt: '2026-07-11 00:00:00' },
  // Inside home/rescue
  { id: 'dir-home-rescue-maps', name: 'maps', type: 'dir', parentId: 'dir-home-rescue', createdAt: '2026-07-11 00:01:00' },
  { id: 'dir-home-rescue-docs', name: 'documents', type: 'dir', parentId: 'dir-home-rescue', createdAt: '2026-07-11 00:01:00' },

  // Inside home/rescue/maps
  { id: 'file-hn-osm', name: 'hanoi_emergency_sectors', type: 'file', parentId: 'dir-home-rescue-maps', extension: '.osm', size: '4.8 MB', content: '<xml>\n  <node id="1" lat="21.0285" lon="105.8542">\n    <tag k="amenity" v="emergency_shelter" />\n  </node>\n</xml>', createdAt: '2026-07-11 00:12:00' },
  { id: 'file-grid-pbf', name: 'vietnam_rescue_grid_topo', type: 'file', parentId: 'dir-home-rescue-maps', extension: '.pbf', size: '54.1 MB', content: '[Protocolbuffer Binary Format]\nTopology data for pathfinding and logistics routing across active disaster zone layers.', createdAt: '2026-07-11 00:13:00' },
  { id: 'file-shelters-kml', name: 'safe_shelters_coordinates', type: 'file', parentId: 'dir-home-rescue-maps', extension: '.kml', size: '420 KB', content: '<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n  <Document>\n    <name>Trạm Cứu Hộ Bạch Mai</name>\n  </Document>\n</kml>', createdAt: '2026-07-11 00:14:00' },
  { id: 'file-route-gpx', name: 'evacuation_track_sh1', type: 'file', parentId: 'dir-home-rescue-maps', extension: '.gpx', size: '18 KB', content: '<gpx version="1.1" creator="RustyOS-GPS">\n  <trk><trkseg><trkpt lat="21.0112" lon="105.8115" /></trkseg></trk>\n</gpx>', createdAt: '2026-07-11 00:15:00' },

  // Inside home/rescue/documents
  { id: 'file-plan-md', name: 'operation_instructions', type: 'file', parentId: 'dir-home-rescue-docs', extension: '.md', size: '3.4 KB', content: '# HƯỚNG DẪN VẬN HÀNH DÃ CHIẾN RUSTYOS\n\n- Đảm bảo pin luôn duy trì ở mức > 30%.\n- Đồng bộ nhật ký vô tuyến sang đĩa sda khẩn cấp.\n- Quét dọn các thư mục tạm định kỳ bằng cron.', createdAt: '2026-07-11 00:16:00' },
  { id: 'file-manual-pdf', name: 'vietnam_redcross_handbook', type: 'file', parentId: 'dir-home-rescue-docs', extension: '.pdf', size: '14.2 MB', content: '[Adobe PDF Portable Document Format]\nSách hướng dẫn sơ cứu quốc gia - Hội Chữ Thập Đỏ Việt Nam biên soạn.\nNén bảo mật mật độ cao.', createdAt: '2026-07-11 00:17:00' },
  { id: 'file-backup-tar', name: 'system_critical_configs', type: 'file', parentId: 'dir-home-rescue-docs', extension: '.tar.gz', size: '840 KB', content: '[Gzipped Tar Archive]\nChứa tệp cấu hình mạng vô tuyến wpa_supplicant.conf, preseed.cfg và cơ sở dữ liệu dã chiến.', createdAt: '2026-07-11 00:18:00' },
  { id: 'file-scripts-zip', name: 'offline_emergency_scripts', type: 'file', parentId: 'dir-home-rescue-docs', extension: '.zip', size: '120 KB', content: '[ZIP Compressed Archive]\n- setup_hotspot.sh\n- run_kiwix.sh\n- auto_telemetry.py', createdAt: '2026-07-11 00:19:00' }
];

const ALLOWED_EXTENSIONS = [
  '.zim', '.pdf', '.txt', '.md', '.osm', '.pbf', '.kml', '.gpx', '.tar.gz', '.zip'
];

export default function FileManager() {
  const [fs, setFs] = useState<FSNode[]>(() => {
    const saved = localStorage.getItem('rustyos_file_system');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved file system', e);
      }
    }
    return initialFileSystem;
  });

  const [currentDirId, setCurrentDirId] = useState<string | null>(null); // null is root '/'
  const [searchTerm, setSearchTerm] = useState('');
  
  // Creation States
  const [isCreatingDir, setIsCreatingDir] = useState(false);
  const [isCreatingFile, setIsCreatingFile] = useState(false);
  const [newDirName, setNewDirName] = useState('');
  const [newFileName, setNewFileName] = useState('');
  const [newFileExt, setNewFileExt] = useState('.zim');
  const [newFileContent, setNewFileContent] = useState('');

  // Reader/Editor States
  const [viewingFile, setViewingFile] = useState<FSNode | null>(null);
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    localStorage.setItem('rustyos_file_system', JSON.stringify(fs));
  }, [fs]);

  // Navigate to folder
  const handleOpenDir = (dirId: string) => {
    setCurrentDirId(dirId);
    setViewingFile(null);
  };

  // Go back
  const handleGoBack = () => {
    if (currentDirId === null) return;
    const currentFolder = fs.find(node => node.id === currentDirId);
    if (currentFolder) {
      setCurrentDirId(currentFolder.parentId);
    }
    setViewingFile(null);
  };

  // Create folder
  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newDirName.trim().replace(/[^a-zA-Z0-9_\-]/g, '');
    if (!cleanName) {
      alert('Tên thư mục không hợp lệ!');
      return;
    }

    // Check duplicate
    const exists = fs.some(node => node.parentId === currentDirId && node.type === 'dir' && node.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) {
      alert('Thư mục đã tồn tại trong đường dẫn này!');
      return;
    }

    const newFolder: FSNode = {
      id: `dir-${Date.now()}`,
      name: cleanName,
      type: 'dir',
      parentId: currentDirId,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    setFs(prev => [...prev, newFolder]);
    setNewDirName('');
    setIsCreatingDir(false);

    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `📁 Đã tạo thư mục mới: "/${getPathString(newFolder.id)}"`,
        type: 'success'
      }
    }));
  };

  // Create file
  const handleCreateFile = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newFileName.trim().replace(/[^a-zA-Z0-9_\-]/g, '');
    if (!cleanName) {
      alert('Tên tập tin không hợp lệ!');
      return;
    }

    const fullNameWithExt = cleanName;
    const exists = fs.some(node => 
      node.parentId === currentDirId && 
      node.type === 'file' && 
      node.name.toLowerCase() === cleanName.toLowerCase() && 
      node.extension === newFileExt
    );

    if (exists) {
      alert('Tập tin đã tồn tại trong đường dẫn này!');
      return;
    }

    const calculatedSize = `${(newFileContent.length / 1024).toFixed(1)} KB`;

    const newFile: FSNode = {
      id: `file-${Date.now()}`,
      name: cleanName,
      type: 'file',
      parentId: currentDirId,
      extension: newFileExt,
      size: calculatedSize,
      content: newFileContent,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };

    setFs(prev => [...prev, newFile]);
    setNewFileName('');
    setNewFileContent('');
    setIsCreatingFile(false);

    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `📄 Đã tạo tệp mới: "${newFile.name}${newFile.extension}"`,
        type: 'success'
      }
    }));
  };

  // Delete node (recursively if folder)
  const handleDeleteNode = (id: string, name: string, type: 'file' | 'dir') => {
    if (!confirm(`Bạn có chắc chắn muốn xóa ${type === 'file' ? 'tập tin' : 'thư mục và tất cả nội dung bên trong'}: "${name}" không?`)) {
      return;
    }

    let idsToDelete = [id];
    if (type === 'dir') {
      const getChildrenIds = (parentId: string): string[] => {
        const children = fs.filter(node => node.parentId === parentId);
        let ids = children.map(c => c.id);
        children.forEach(c => {
          if (c.type === 'dir') {
            ids = [...ids, ...getChildrenIds(c.id)];
          }
        });
        return ids;
      };
      idsToDelete = [id, ...getChildrenIds(id)];
    }

    setFs(prev => prev.filter(node => !idsToDelete.includes(node.id)));
    if (viewingFile && idsToDelete.includes(viewingFile.id)) {
      setViewingFile(null);
    }

    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `🗑️ Đã xóa ${type === 'file' ? 'tập tin' : 'thư mục'}: "${name}"`,
        type: 'warning'
      }
    }));
  };

  // Save edited file content
  const handleSaveFileEdit = () => {
    if (!viewingFile) return;
    const updatedContent = editContent;
    const newSize = `${(updatedContent.length / 1024).toFixed(1)} KB`;

    setFs(prev => prev.map(node => {
      if (node.id === viewingFile.id) {
        return {
          ...node,
          content: updatedContent,
          size: newSize
        };
      }
      return node;
    }));

    setViewingFile(prev => prev ? { ...prev, content: updatedContent, size: newSize } : null);

    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: `💾 Đã lưu thay đổi cho tệp: "${viewingFile.name}${viewingFile.extension}"`,
        type: 'success'
      }
    }));
  };

  // Get Breadcrumbs path nodes
  const getPathNodes = (dirId: string | null): FSNode[] => {
    if (dirId === null) return [];
    const node = fs.find(n => n.id === dirId);
    if (!node) return [];
    return [...getPathNodes(node.parentId), node];
  };

  // Get path string
  const getPathString = (dirId: string | null): string => {
    if (dirId === null) return '';
    const node = fs.find(n => n.id === dirId);
    if (!node) return '';
    const parentPath = getPathString(node.parentId);
    return parentPath ? `${parentPath}/${node.name}` : node.name;
  };

  // Nodes inside current directory
  const currentLevelNodes = fs.filter(node => node.parentId === currentDirId);

  // Filtered list by search
  const filteredNodes = currentLevelNodes.filter(node => {
    const fullName = node.name + (node.extension || '');
    return fullName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="flex h-full bg-[#0a0a0b] text-[#e0e0e0] font-mono select-none" id="filemanager-app">
      {/* Left directory tree layout */}
      <div className="w-64 border-r border-[#333] bg-[#0d0e11] flex flex-col p-3">
        <div className="flex items-center gap-2 text-[#f27d26] text-xs font-bold uppercase tracking-wider mb-3 border-b border-[#222] pb-2">
          <HardDrive className="h-4 w-4" />
          <span>BỘ LƯU TRỮ CHÍNH</span>
        </div>

        {/* Directory Navigator / Tree View */}
        <div className="flex-1 overflow-y-auto space-y-1 text-xs">
          <button 
            onClick={() => handleOpenDir(null)}
            className={`w-full text-left px-2.5 py-1.5 rounded transition flex items-center gap-2 cursor-pointer ${
              currentDirId === null ? 'bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/20 font-bold' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>/ (gốc)</span>
          </button>
          
          {fs.filter(n => n.type === 'dir').map(dir => (
            <button
              key={dir.id}
              onClick={() => handleOpenDir(dir.id)}
              className={`w-full text-left pl-5 pr-2 py-1.5 rounded transition flex items-center justify-between cursor-pointer ${
                currentDirId === dir.id ? 'bg-[#f27d26]/10 text-[#f27d26] border border-[#f27d26]/20 font-bold' : 'text-slate-400 hover:text-white hover:bg-[#111215]'
              }`}
            >
              <span className="truncate flex items-center gap-1.5">
                <Folder className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span>{dir.name}</span>
              </span>
              <span className="text-[9px] text-slate-600 font-bold">/{dir.parentId ? fs.find(p=>p.id===dir.parentId)?.name : ''}</span>
            </button>
          ))}
        </div>

        {/* Info panel */}
        <div className="border-t border-[#222] pt-3 text-[10px] text-slate-500 space-y-1 bg-[#090a0c] p-2 rounded">
          <div className="font-bold text-[#f27d26]">QUY TẮC ĐỊNH DẠNG:</div>
          <p className="leading-normal">RustyOS hỗ trợ các tệp cứu nạn dã chiến như: .zim (kiwix), .pdf (tài liệu), .txt/.md (văn bản), .osm/.pbf (bản đồ), .kml/.gpx (tọa độ GPS), .tar.gz/.zip (sao lưu nén).</p>
        </div>
      </div>

      {/* Main folder grid and file editor area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navigation header toolbar */}
        <div className="h-12 border-b border-[#333] bg-[#0d0e11] px-4 flex items-center justify-between shrink-0">
          {/* Path Breadcrumbs */}
          <div className="flex items-center gap-1 text-xs">
            {currentDirId !== null && (
              <button 
                onClick={handleGoBack}
                className="p-1 rounded hover:bg-[#1c1c1f] text-[#f27d26] transition cursor-pointer mr-1"
                title="Quay lại thư mục cha"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            
            <button onClick={() => handleOpenDir(null)} className="text-slate-400 hover:text-white">root</button>
            
            {getPathNodes(currentDirId).map(node => (
              <React.Fragment key={node.id}>
                <span className="text-slate-600">/</span>
                <button onClick={() => handleOpenDir(node.id)} className="text-slate-300 hover:text-white font-semibold">
                  {node.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          {/* Action buttons & Search */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm tập tin..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-[#111215] border border-[#333] rounded px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-[#f27d26] w-36"
              />
              <Search className="h-3.5 w-3.5 absolute right-2 top-2 text-slate-600" />
            </div>

            <button
              onClick={() => {
                setIsCreatingDir(true);
                setIsCreatingFile(false);
              }}
              className="px-2.5 py-1.5 rounded bg-[#111215] border border-[#333] hover:border-amber-500/50 text-slate-200 text-xs flex items-center gap-1 cursor-pointer transition"
            >
              <FolderPlus className="h-3.5 w-3.5 text-amber-500" />
              <span className="hidden sm:inline">Thư Mục</span>
            </button>

            <button
              onClick={() => {
                setIsCreatingFile(true);
                setIsCreatingDir(false);
              }}
              className="px-2.5 py-1.5 rounded bg-[#f27d26] text-black hover:bg-[#d66513] text-xs font-bold flex items-center gap-1 cursor-pointer transition"
            >
              <FilePlus className="h-3.5 w-3.5" />
              <span>+ Tập Tin</span>
            </button>
          </div>
        </div>

        {/* Content area split: Files or Editors */}
        <div className="flex-1 overflow-hidden flex">
          {/* Left: Current Folder Files/Folders Grid */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 custom-scrollbar">
            {/* Create Folder Popup Mode */}
            {isCreatingDir && (
              <form onSubmit={handleCreateFolder} className="bg-[#111215] border border-[#f27d26]/30 p-3.5 rounded-lg flex flex-col gap-2.5 max-w-md">
                <span className="text-[10px] text-[#f27d26] font-bold uppercase tracking-wider">📁 TẠO THƯ MỤC KHẨN CẤP</span>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Ten_thu_muc (viet_lien_khong_dau)"
                    value={newDirName}
                    onChange={(e) => setNewDirName(e.target.value)}
                    className="flex-1 rounded bg-[#0d0e11] border border-[#333] py-1.5 px-2.5 text-xs text-slate-200 focus:border-[#f27d26] focus:outline-none font-mono"
                    autoFocus
                  />
                  <button type="submit" className="px-3.5 py-1.5 rounded bg-[#f27d26] text-black text-xs font-bold cursor-pointer">
                    Tạo
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setIsCreatingDir(false)}
                    className="px-3 py-1.5 rounded bg-[#1c1c1f] border border-[#333] text-xs text-slate-400 cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              </form>
            )}

            {/* Create File Popup Mode */}
            {isCreatingFile && (
              <form onSubmit={handleCreateFile} className="bg-[#111215] border border-[#f27d26]/30 p-4 rounded-lg flex flex-col gap-3 max-w-lg">
                <span className="text-[10px] text-[#f27d26] font-bold uppercase tracking-wider">📄 TẠO TẬP TIN CỨU NẠN MỚI</span>
                
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2">
                    <label className="text-[9px] text-slate-500 block mb-0.5 uppercase font-bold">Tên tệp (không khoảng cách):</label>
                    <input
                      type="text"
                      required
                      placeholder="hanoi_evacuation_plan"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      className="w-full rounded bg-[#0d0e11] border border-[#333] py-1.5 px-2.5 text-xs text-slate-200 focus:border-[#f27d26] focus:outline-none font-mono"
                      autoFocus
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-500 block mb-0.5 uppercase font-bold">Đuôi tệp:</label>
                    <select
                      value={newFileExt}
                      onChange={(e) => setNewFileExt(e.target.value)}
                      className="w-full rounded bg-[#0d0e11] border border-[#333] py-1.5 px-2 text-xs text-slate-200 focus:border-[#f27d26] focus:outline-none font-mono cursor-pointer"
                    >
                      {ALLOWED_EXTENSIONS.map(ext => (
                        <option key={ext} value={ext}>{ext}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[9px] text-slate-500 block mb-0.5 uppercase font-bold">Nội dung tệp:</label>
                  <textarea
                    rows={4}
                    placeholder="Nhập nội dung văn bản thô hoặc đặc tính kỹ thuật..."
                    value={newFileContent}
                    onChange={(e) => setNewFileContent(e.target.value)}
                    className="w-full rounded bg-[#0d0e11] border border-[#333] py-2 px-2.5 text-xs text-slate-200 focus:border-[#f27d26] focus:outline-none font-mono"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <button 
                    type="button" 
                    onClick={() => setIsCreatingFile(false)}
                    className="px-3 py-1.5 rounded bg-[#1c1c1f] border border-[#333] text-xs text-slate-400 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button type="submit" className="px-5 py-1.5 rounded bg-[#f27d26] text-black text-xs font-bold cursor-pointer">
                    Tạo Tập Tin
                  </button>
                </div>
              </form>
            )}

            {/* List of elements (Grid table) */}
            {filteredNodes.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-[#222] rounded-lg bg-[#0d0e11]/60">
                <AlertCircle className="h-8 w-8 text-slate-600 mb-2" />
                <span className="text-xs text-slate-500 font-bold uppercase">Thư mục trống</span>
                <p className="text-[11px] text-slate-600 mt-1 max-w-xs">Nhấp nút + Tập Tin hoặc Thư Mục phía trên để tạo lưu trữ dã chiến mới.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {filteredNodes.map(node => {
                  const isDir = node.type === 'dir';
                  return (
                    <div 
                      key={node.id}
                      className={`group relative border rounded-lg p-3 flex items-start gap-2.5 transition bg-[#0d0e11]/50 cursor-pointer ${
                        viewingFile?.id === node.id 
                          ? 'border-[#f27d26] bg-[#f27d26]/5' 
                          : 'border-[#333] hover:border-[#555] hover:bg-[#121317]'
                      }`}
                      onClick={() => {
                        if (isDir) {
                          handleOpenDir(node.id);
                        } else {
                          setViewingFile(node);
                          setEditContent(node.content || '');
                        }
                      }}
                    >
                      {/* Icon */}
                      {isDir ? (
                        <Folder className="h-8 w-8 text-amber-500 shrink-0" />
                      ) : (
                        <File className="h-8 w-8 text-sky-400 shrink-0" />
                      )}

                      {/* Info */}
                      <div className="flex-1 overflow-hidden pr-6">
                        <div className="font-bold text-xs text-slate-200 truncate group-hover:text-white">
                          {node.name}{node.extension || ''}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1.5">
                          <span>{isDir ? 'Thư mục' : node.size}</span>
                          <span className="text-slate-700">•</span>
                          <span className="text-[9px] text-slate-600">{node.createdAt.split(' ')[0]}</span>
                        </div>
                      </div>

                      {/* Trash Delete Action */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteNode(node.id, node.name + (node.extension || ''), node.type);
                        }}
                        className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-slate-500 hover:text-red-400 transition cursor-pointer"
                        title="Xóa vĩnh viễn"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Selected File Reader / Code Editor */}
          {viewingFile && (
            <div className="w-96 border-l border-[#333] bg-[#0d0e11] flex flex-col overflow-hidden animate-[fadeIn_0.15s_ease-out]">
              {/* Header */}
              <div className="p-3 border-b border-[#333] bg-[#111215] flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2 overflow-hidden mr-2">
                  <FileText className="h-4 w-4 text-sky-400 shrink-0" />
                  <span className="text-xs font-bold text-[#f27d26] truncate uppercase font-mono">
                    {viewingFile.name}{viewingFile.extension}
                  </span>
                </div>
                <button 
                  onClick={() => setViewingFile(null)}
                  className="px-2 py-0.5 rounded hover:bg-[#222] text-xs text-slate-400 border border-[#333] cursor-pointer"
                >
                  Đóng
                </button>
              </div>

              {/* Attributes */}
              <div className="p-3 bg-[#08090a] border-b border-[#222] text-[10px] text-slate-500 grid grid-cols-2 gap-1 font-mono">
                <div>ĐỊNH DẠNG: <span className="text-[#f27d26] font-bold uppercase">{viewingFile.extension?.replace('.', '')}</span></div>
                <div>DUNG LƯỢNG: <span className="text-slate-300 font-bold">{viewingFile.size}</span></div>
                <div className="col-span-2 truncate">PATH: <span className="text-slate-400">/{getPathString(viewingFile.id)}</span></div>
              </div>

              {/* Text content view & edit area */}
              <div className="flex-1 overflow-y-auto p-3 font-mono">
                <label className="text-[10px] text-slate-500 block mb-1 uppercase font-bold">Trình biên soạn thô (Raw Editor):</label>
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full h-[320px] rounded bg-[#070809] border border-[#222] p-2.5 text-xs text-emerald-400 font-mono focus:outline-none focus:border-[#f27d26]/50 resize-y select-text leading-relaxed"
                />
              </div>

              {/* Footer Save action */}
              <div className="p-3 border-t border-[#333] bg-[#111215] flex gap-2 justify-end shrink-0">
                <button
                  onClick={handleSaveFileEdit}
                  className="w-full py-1.5 rounded bg-[#f27d26] hover:bg-[#d66513] text-black font-bold text-xs transition cursor-pointer"
                >
                  LƯU THAY ĐỔI DỮ LIỆU
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
