import React from 'react';
import { Globe, Sun, Moon, Layout, AlertTriangle, RefreshCw, Check, ShieldAlert } from 'lucide-react';

interface SettingsProps {
  language: 'vi' | 'en' | 'es';
  setLanguage: (lang: 'vi' | 'en' | 'es') => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  layout: 'RustyDefault' | 'RustyStart' | 'RustyInner';
  setLayout: (layout: 'RustyDefault' | 'RustyStart' | 'RustyInner') => void;
  pendingLayout: 'RustyDefault' | 'RustyStart' | 'RustyInner' | null;
  setPendingLayout: (layout: 'RustyDefault' | 'RustyStart' | 'RustyInner' | null) => void;
  triggerReboot: () => void;
}

const translations = {
  vi: {
    title: 'CẤU HÌNH HỆ THỐNG - SETTINGS v1.2',
    desc: 'Tùy chỉnh thông số môi trường, ngôn ngữ hiển thị và bố cục giao diện đồ họa dã chiến của RustyOS.',
    langSection: '1. Ngôn ngữ hiển thị (Language)',
    langDesc: 'Chọn ngôn ngữ hệ thống cho các nhãn, thông báo và thanh công cụ dã chiến.',
    themeSection: '2. Chế độ giao diện (Theme Mode)',
    themeDesc: 'Chuyển đổi giao diện Sáng / Tối. Lưu ý các thông số tiết kiệm pin khẩn cấp.',
    themeWarning: '⚠️ CẢNH BÁO TIÊU HAO PIN: Giao diện SÁNG (Light Mode) sẽ làm màn hình phát sáng tối đa, tiêu thụ thêm khoảng 30% - 35% điện năng từ pin sạc dự phòng so với giao diện TỐI màu hổ phách tiêu chuẩn.',
    layoutSection: '3. Bố cục giao diện Desktop (Layout Style)',
    layoutDesc: 'Sắp xếp lại thanh tác vụ, trình khởi chạy ứng dụng và cấu trúc hiển thị của hệ thống.',
    layoutWarning: '⚠️ YÊU CẦU KHỞI ĐỘNG LẠI (REBOOT): Việc làm lại toàn bộ giao diện yêu cầu hệ thống nạp lại nhân Kernel và cấu hình Openbox Window Manager. Thay đổi sẽ chỉ có hiệu lực sau khi bạn nhấn nút REBOOT.',
    rebootBtn: 'KHỞI ĐỘNG LẠI HỆ THỐNG NGAY (REBOOT NOW)',
    rebootAlert: 'Có thay đổi chưa áp dụng! Hãy nhấn Reboot để kích hoạt giao diện mới.',
    saveSuccess: 'Đã lưu cấu hình tạm thời. Nhấn Reboot để hoàn tất áp dụng!',
    statusLabel: 'TRẠNG THÁI:',
    activeLabel: 'ĐANG HOẠT ĐỘNG',
    pendingLabel: 'CHỜ REBOOT',
  },
  en: {
    title: 'SYSTEM CONFIGURATION - SETTINGS v1.2',
    desc: 'Customize environment variables, system language, and the graphical desktop layout of RustyOS.',
    langSection: '1. System Language',
    langDesc: 'Select the primary display language for menus, labels, and rescue notifications.',
    themeSection: '2. Visual Theme (Light / Dark)',
    themeDesc: 'Switch between Light and Dark interface modes. Monitor energy constraints.',
    themeWarning: '⚠️ BATTERY DRAIN WARNING: Light Mode forces the display panels to draw maximum power, increasing energy consumption by 30% - 35% compared to the standard, highly-efficient Dark Amber theme.',
    layoutSection: '3. Desktop Layout Style',
    layoutDesc: 'Rearrange the taskbar, application launcher menu, and system display architecture.',
    layoutWarning: '⚠️ REBOOT REQUIRED: Applying a brand new desktop layout requires reloading the kernel modules and re-initializing the Openbox Window Manager. Changes take effect only after a system reboot.',
    rebootBtn: 'REBOOT SYSTEM NOW',
    rebootAlert: 'Pending layout changes detected! Click Reboot to activate the new layout.',
    saveSuccess: 'Configuration saved temporarily. Click Reboot to finalize application!',
    statusLabel: 'STATUS:',
    activeLabel: 'ACTIVE',
    pendingLabel: 'PENDING REBOOT',
  },
  es: {
    title: 'CONFIGURACIÓN DEL SISTEMA - CONFIGURACIONES v1.2',
    desc: 'Personalice las variables de entorno, el idioma del sistema y el diseño gráfico de RustyOS.',
    langSection: '1. Idioma del sistema',
    langDesc: 'Seleccione el idioma de visualización para menús, etiquetas y notificaciones de rescate.',
    themeSection: '2. Tema visual (Claro / Oscuro)',
    themeDesc: 'Cambie entre los modos de interfaz claro y oscuro. Monitorear las restricciones de energía.',
    themeWarning: '⚠️ ADVERTENCIA DE BATERÍA: El modo claro obliga a las pantallas a consumir la máxima potencia, aumentando el consumo de energía en un 30% - 35% en comparación con el tema estándar de color ámbar.',
    layoutSection: '3. Estilo de diseño de escritorio',
    layoutDesc: 'Reorganice la barra de tareas, el menú de inicio y la arquitectura de pantalla del sistema.',
    layoutWarning: '⚠️ REINICIO REQUERIDO: Aplicar un diseño de escritorio completamente nuevo requiere recargar los módulos del núcleo e inicializar el Administrador de ventanas. Los cambios se aplican después de reiniciar.',
    rebootBtn: 'REINICIAR EL SISTEMA AHORA',
    rebootAlert: '¡Se detectaron cambios de diseño pendientes! Haga clic en Reiniciar para activar.',
    saveSuccess: 'Configuración guardada temporalmente. ¡Haga clic en Reiniciar para finalizar!',
    statusLabel: 'ESTADO:',
    activeLabel: 'ACTIVO',
    pendingLabel: 'REINICIO PENDIENTE',
  }
};

export default function Settings({
  language,
  setLanguage,
  theme,
  setTheme,
  layout,
  setLayout,
  pendingLayout,
  setPendingLayout,
  triggerReboot
}: SettingsProps) {
  const t = translations[language] || translations.vi;

  const handleLayoutChange = (newLayout: 'RustyDefault' | 'RustyStart' | 'RustyInner') => {
    if (newLayout === layout) {
      setPendingLayout(null);
    } else {
      setPendingLayout(newLayout);
      // Dispatch custom notification toast
      window.dispatchEvent(new CustomEvent('rustyos-notification', {
        detail: {
          message: language === 'vi' 
            ? `Bố cục đã đổi sang ${newLayout}. Cần khởi động lại để áp dụng!` 
            : language === 'es'
            ? `Diseño cambiado a ${newLayout}. ¡Se requiere reiniciar para aplicar!`
            : `Layout changed to ${newLayout}. Reboot required to apply!`,
          type: 'warning'
        }
      }));
    }
  };

  const handleThemeChange = (newTheme: 'dark' | 'light') => {
    setTheme(newTheme);
    // Dispatch custom notification toast
    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: language === 'vi' 
          ? `Giao diện đã chuyển sang chế độ ${newTheme === 'dark' ? 'Tối' : 'Sáng'}!` 
          : language === 'es'
          ? `¡Tema cambiado al modo ${newTheme === 'dark' ? 'Oscuro' : 'Claro'}!`
          : `Theme changed to ${newTheme} mode!`,
        type: newTheme === 'light' ? 'warning' : 'success'
      }
    }));
  };

  const handleLanguageChange = (newLang: 'vi' | 'en' | 'es') => {
    setLanguage(newLang);
    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: {
        message: newLang === 'vi' 
          ? 'Đã chuyển đổi ngôn ngữ sang Tiếng Việt!' 
          : newLang === 'es'
          ? '¡Idioma cambiado a Español!'
          : 'Language switched to English!',
        type: 'success'
      }
    }));
  };

  return (
    <div className={`h-full overflow-y-auto p-6 font-mono select-none ${theme === 'light' ? 'bg-[#f4f4f6] text-[#1a1a1a]' : 'bg-[#0a0a0b] text-[#e0e0e0]'}`} id="settings-app">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Banner */}
        <div className={`border p-4 rounded-lg flex items-start gap-3 ${theme === 'light' ? 'bg-white border-[#ccc] shadow-sm' : 'bg-[#121316] border-[#333]'}`}>
          <ShieldAlert className="h-6 w-6 text-[#f27d26] shrink-0 mt-0.5 animate-pulse" />
          <div className="space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#f27d26]">
              {t.title}
            </h2>
            <p className={`text-[11px] leading-relaxed ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>
              {t.desc}
            </p>
          </div>
        </div>

        {/* 1. Language Selection */}
        <div className={`border p-4 rounded-lg space-y-3 ${theme === 'light' ? 'bg-white border-[#ccc]' : 'bg-[#0d0e11] border-[#333]'}`}>
          <div className="flex items-center gap-2 border-b pb-2 border-dashed border-[#444]/30">
            <Globe className="h-4 w-4 text-[#f27d26]" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#f27d26]">{t.langSection}</h3>
          </div>
          <p className={`text-[11px] ${theme === 'light' ? 'text-slate-600' : 'text-slate-400'}`}>{t.langDesc}</p>
          
          <div className="grid grid-cols-3 gap-2 pt-1">
            {(['vi', 'en', 'es'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`flex items-center justify-between px-3 py-2 border text-xs font-bold rounded cursor-pointer transition-all ${
                  language === lang
                    ? 'bg-[#f27d26] text-black border-[#f27d26]'
                    : theme === 'light'
                    ? 'bg-[#eaeaea] hover:bg-[#ddd] text-slate-800 border-[#ccc]'
                    : 'bg-[#15161a] hover:bg-[#202126] text-slate-300 border-[#2a2b30]'
                }`}
              >
                <span>{lang === 'vi' ? 'Tiếng Việt 🇻🇳' : lang === 'es' ? 'Español 🇪🇸' : 'English 🇺🇸'}</span>
                {language === lang && <Check className="h-3.5 w-3.5" />}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Theme Selection - Locked to Dark Mode to save battery */}
        <div className="border p-4 rounded-lg space-y-3 bg-[#0d0e11] border-[#333]">
          <div className="flex items-center gap-2 border-b pb-2 border-dashed border-[#444]/30">
            <Moon className="h-4 w-4 text-[#f27d26]" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#f27d26]">
              {language === 'vi' ? '2. KHÓA CHẾ ĐỘ TIẾT KIỆM PIN (Theme Mode)' : language === 'es' ? '2. MODO DE AHORRO DE ENERGÍA DE BLOQUEO' : '2. POWER CONSERVATION LOCK'}
            </h3>
          </div>
          <p className="text-[11px] text-slate-400">
            {language === 'vi' 
              ? 'Tính năng Giao diện Sáng (Light Mode) đã bị vô hiệu hóa vĩnh viễn để bảo toàn dung lượng pin tối đa của hệ thống dã chiến.' 
              : language === 'es'
              ? 'La función del modo claro se ha desactivado permanentemente para conservar la capacidad máxima de la batería del sistema de rescate.'
              : 'Light Mode feature has been permanently disabled to preserve maximum battery capacity for the emergency rescue system.'}
          </p>
          
          <div className="flex items-center gap-2.5 p-3 rounded border bg-amber-950/20 border-[#f27d26]/40 text-[#f27d26] text-[10px] leading-relaxed">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#f27d26] mt-0.5 animate-pulse" />
            <div>
              <p className="font-extrabold uppercase">
                {language === 'vi' ? 'CHẾ ĐỘ TỐI BẮT BUỘC (AMBER DARK ACTIVE)' : language === 'es' ? 'MODO OSCURO OBLIGATORIO (AMBER DARK)' : 'MANDATORY AMBER DARK MODE'}
              </p>
              <p className="text-slate-400 font-medium mt-0.5">
                {language === 'vi' 
                  ? 'Giao diện Tối màu hổ phách giúp tiết kiệm 30% - 35% điện năng hiển thị. Bảo vệ linh kiện phần cứng dã chiến.' 
                  : language === 'es'
                  ? 'El modo oscuro ámbar ahorra un 30% - 35% de energía de la pantalla. Protege los componentes de hardware dã chiến.'
                  : 'Amber dark interface saves 30% - 35% display power. Safeguards specialized hardware components.'}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Layout Selection */}
        <div className="border p-4 rounded-lg space-y-3 bg-[#0d0e11] border-[#333]">
          <div className="flex items-center gap-2 border-b pb-2 border-dashed border-[#444]/30">
            <Layout className="h-4 w-4 text-[#f27d26]" />
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#f27d26]">{t.layoutSection}</h3>
          </div>
          <p className="text-[11px] text-slate-400">{t.layoutDesc}</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
            {/* RustyDefault */}
            <button
              onClick={() => handleLayoutChange('RustyDefault')}
              className={`flex flex-col items-center p-3 border text-xs font-bold rounded cursor-pointer transition-all gap-1.5 ${
                (pendingLayout || layout) === 'RustyDefault'
                  ? 'bg-[#f27d26] text-black border-[#f27d26]'
                  : 'bg-[#15161a] hover:bg-[#202126] text-slate-300 border-[#2a2b30]'
              }`}
            >
              <span className="uppercase text-[10px] tracking-wide">RustyDefault</span>
              <div className="w-16 h-10 border border-current rounded flex overflow-hidden opacity-80 pointer-events-none">
                <div className="w-3 bg-current h-full"></div>
                <div className="flex-1 bg-transparent"></div>
              </div>
              <span className="text-[9px] font-normal mt-1 flex items-center gap-1">
                {t.statusLabel} <span className="underline">{layout === 'RustyDefault' ? t.activeLabel : t.pendingLabel}</span>
              </span>
            </button>

            {/* RustyStart */}
            <button
              onClick={() => handleLayoutChange('RustyStart')}
              className={`flex flex-col items-center p-3 border text-xs font-bold rounded cursor-pointer transition-all gap-1.5 ${
                (pendingLayout || layout) === 'RustyStart'
                  ? 'bg-[#f27d26] text-black border-[#f27d26]'
                  : 'bg-[#15161a] hover:bg-[#202126] text-slate-300 border-[#2a2b30]'
              }`}
            >
              <span className="text-[10px] tracking-wide uppercase font-extrabold">RUSTYSTART</span>
              <div className="w-16 h-10 border border-current rounded flex flex-col justify-between overflow-hidden opacity-80 pointer-events-none">
                <div className="flex-1 bg-transparent"></div>
                <div className="h-2 bg-current w-full"></div>
              </div>
              <span className="text-[9px] font-normal mt-1 flex items-center gap-1">
                {t.statusLabel} <span className="underline">{layout === 'RustyStart' ? t.activeLabel : t.pendingLabel}</span>
              </span>
            </button>

            {/* RustyInner */}
            <button
              onClick={() => handleLayoutChange('RustyInner')}
              className={`flex flex-col items-center p-3 border text-xs font-bold rounded cursor-pointer transition-all gap-1.5 ${
                (pendingLayout || layout) === 'RustyInner'
                  ? 'bg-[#f27d26] text-black border-[#f27d26]'
                  : 'bg-[#15161a] hover:bg-[#202126] text-slate-300 border-[#2a2b30]'
              }`}
            >
              <span className="text-[10px] tracking-wide uppercase font-extrabold">RUSTYINNER</span>
              <div className="w-16 h-10 border border-current rounded flex flex-col justify-between items-center overflow-hidden p-0.5 opacity-80 pointer-events-none">
                <div className="h-1 bg-current w-full"></div>
                <div className="flex-1 bg-transparent"></div>
                <div className="h-1.5 bg-current w-10 rounded-xs"></div>
              </div>
              <span className="text-[9px] font-normal mt-1 flex items-center gap-1">
                {t.statusLabel} <span className="underline">{layout === 'RustyInner' ? t.activeLabel : t.pendingLabel}</span>
              </span>
            </button>
          </div>

          {/* Reboot Warning Banner */}
          {pendingLayout && (
            <div className={`p-4 rounded border text-xs space-y-3 ${
              theme === 'light' 
                ? 'bg-red-50 border-red-200 text-red-800' 
                : 'bg-red-950/25 border-red-500/25 text-red-400'
            }`}>
              <div className="flex gap-2">
                <AlertTriangle className="h-5 w-5 shrink-0 text-red-500" />
                <p className="font-bold">{t.layoutWarning}</p>
              </div>

              {/* Action button to trigger Reboot */}
              <button
                onClick={triggerReboot}
                className="w-full py-2.5 rounded bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition cursor-pointer shadow-md"
              >
                <RefreshCw className="h-4 w-4 animate-spin-slow" />
                <span>{t.rebootBtn}</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
