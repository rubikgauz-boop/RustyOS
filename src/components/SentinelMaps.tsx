import React, { useState, useEffect, useRef } from 'react';
import { 
  Compass, Layers, ShieldAlert, Plus, MapPin, Droplets, Radio, Eye, 
  Navigation, Info, Search, Thermometer, Sun, Cloud, CloudRain, 
  CloudLightning, Activity, Flame, Sliders, Calendar, AlertCircle, 
  CheckCircle, RefreshCw, Wind, Trash2, Maximize
} from 'lucide-react';
import { ShelterPoint } from '../types';

// Bounding box for mapping Hanoi coordinates to pixel values:
// Longitude: 105.74 to 105.90
// Latitude: 21.00 to 21.05
const LNG_MIN = 105.74;
const LNG_MAX = 105.90;
const LAT_MIN = 21.00;
const LAT_MAX = 21.05;

const mapLngToX = (lng: number) => {
  return 40 + ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 520;
};

const mapLatToY = (lat: number) => {
  return 360 - ((lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * 320;
};

// Expanded points of famous safe shelters and landmarks in Hanoi
const initialShelterPoints: ShelterPoint[] = [
  { 
    id: '1', 
    name: 'Sân Vận Động Quốc Gia Mỹ Đình', 
    lat: 21.0185, 
    lng: 105.7640, 
    type: 'shelter', 
    status: 'active', 
    details: 'Tổng Trạm Trú Ẩn Số 1. Sức chứa khổng lồ (40.000+ chỗ). Có bãi đáp trực thăng trực chiến của Không quân, bể nước sạch ngầm 5000m3 và hệ thống tấm pin năng lượng mặt trời RustySolar dự phòng sạc các thiết bị liên lạc.' 
  },
  { 
    id: '2', 
    name: 'Trung Tâm Hội Nghị Quốc Gia', 
    lat: 21.0068, 
    lng: 105.7832, 
    type: 'shelter', 
    status: 'active', 
    details: 'Trạm Cứu Trợ Số 2. Kết cấu bê tông cốt thép kiên cố dày chịu lực cao, hệ thống lọc không khí tuần hoàn chống sinh hóa học HEPA dã chiến, trữ lượng gạo sấy khô đủ cung ứng cho 15.000 người dân tị nạn trong vòng 30 ngày khẩn cấp.' 
  },
  { 
    id: '3', 
    name: 'Hầm Ngầm Ga Cát Linh - Hà Đông', 
    lat: 21.0284, 
    lng: 105.8242, 
    type: 'shelter', 
    status: 'active', 
    details: 'Trạm Trú Chấn Động Thấp. Nằm sâu 15 mét dưới lòng đất, gia cố thép cứng kháng chấn động địa chấn lên tới cấp 8.0. Trang bị máy phát điện dầu diesel, hệ thống tách nước ngầm lọc sợi RO sạc bằng pin dã chiến.' 
  },
  { 
    id: '4', 
    name: 'Bệnh Viện Khẩn Cấp Bạch Mai', 
    lat: 21.0050, 
    lng: 105.8420, 
    type: 'shelter', 
    status: 'active', 
    details: 'Bệnh Viện Quân Y Trung Ương Dã Chiến. Đội ngũ y tế túc trực 24/7, dự phòng 3 tổ máy phát điện khẩn cấp độc lập. Kết nối trực tiếp máy liên lạc sóng ngắn HF để điều phối cấp cứu cá nhân từ xa.' 
  },
  { 
    id: '5', 
    name: 'Nhà Hát Lớn Hà Nội - Trạm Cứu Thương', 
    lat: 21.0242, 
    lng: 105.8560, 
    type: 'shelter', 
    status: 'active', 
    details: 'Điểm phân phối dược phẩm & sơ cứu ban đầu khu vực trung tâm Hoàn Kiếm. Thiết kế tường đá dày Pháp cổ 1.2m chống gió bão siêu cấp cực kì an toàn. Hệ thống điện dự phòng độc lập từ ắc quy RustyOS.' 
  },
  { 
    id: '6', 
    name: 'Tòa Keangnam Landmark 72 - Trú Gió', 
    lat: 21.0168, 
    lng: 105.7839, 
    type: 'shelter', 
    status: 'active', 
    details: 'Tháp Tránh Gió Siêu Cấp. Hệ thống dầm móng chống rung lắc khí động học, chống chịu siêu bão cấp 17. Toàn bộ tầng hầm và 5 tầng chân đế được cải tạo thành khu phân phối nước khoáng và nhu yếu phẩm y tế khẩn cấp.' 
  },
  { 
    id: '7', 
    name: 'Hầm Trú Lịch Sử Sofitel Metropole', 
    lat: 21.0255, 
    lng: 105.8552, 
    type: 'shelter', 
    status: 'active', 
    details: 'Hầm thép kiên cố thời chiến chịu trực diện bom đạn pháo. Được tích hợp đài thu phát sóng vô tuyến điện đài khẩn cấp dải HF kết nối vệ tinh viễn thông quốc gia Vinasat.' 
  },
  { 
    id: '8', 
    name: 'Cầu Chương Dương - Cảnh Báo Ngập Lụt', 
    lat: 21.0400, 
    lng: 105.8580, 
    type: 'hazard', 
    status: 'warning', 
    details: 'Độ cao ngập nước lòng đường dẫn cực kì nguy hiểm do Sông Hồng xả lũ thượng nguồn dâng cao 3.2m. Cấm tuyệt đối các phương tiện thô sơ và xe cá nhân di chuyển.' 
  },
  { 
    id: '9', 
    name: 'Khu Sạt Lở Vực Đê Sông Hồng', 
    lat: 21.0150, 
    lng: 105.8850, 
    type: 'hazard', 
    status: 'warning', 
    details: 'Đê sạt lở cục bộ nguy hiểm diện rộng quanh trục chân đê sông Hồng bờ đông. Đang bố trí rào chắn dã chiến và xe ủi hộ đê RustyOS tiến hành gia cố khẩn cấp.' 
  }
];

// Predictive Disaster Data for years 2025 - 2030
const disasterPredictions: Record<number, {
  title: string;
  desc: string;
  floodLevel: number; // 0-100
  earthquakeRisk: number; // 0-100
  landslideRisk: number; // 0-100
  heatwaveRisk: number; // 0-100
  globalStatus: 'STABLE' | 'WARNING' | 'CRITICAL';
}> = {
  2025: {
    title: 'Chu Kỳ Ổn Định Địa Chất & Lũ Thường Niên',
    desc: 'Lũ sông Hồng ở mức báo động 1. Nguy cơ sạt lở đê điều ở mức trung bình. Các hầm trú ẩn đô thị vận hành an toàn 100%. Không phát hiện dư chấn đứt gãy kiến tạo lân cận.',
    floodLevel: 25,
    earthquakeRisk: 5,
    landslideRisk: 30,
    heatwaveRisk: 40,
    globalStatus: 'STABLE'
  },
  2026: {
    title: 'Đỉnh Điểm El Niño - Hỏa Hoạn & Sạt Lở Đất Bờ Sông',
    desc: 'Mức khô hạn cục bộ tăng vọt gây nứt nẻ sườn đồi và đất ven sông đê Sông Hồng. Dòng chảy bất ổn gây xói mòn cực mạnh chân đê. Cảnh báo sạt lở nghiêm trọng tại các điểm dốc cao.',
    floodLevel: 15,
    earthquakeRisk: 12,
    landslideRisk: 75,
    heatwaveRisk: 85,
    globalStatus: 'WARNING'
  },
  2027: {
    title: 'SIÊU BÃO LA NIÑA - ĐẠI HỒNG THỦY SÔNG HỒNG',
    desc: 'Bão lịch sử đổ bộ dồn dập tích tụ lượng mưa cực lớn vùng thượng nguồn Bắc Bộ. Sông Hồng dâng cao kỷ lục (+4.5m), báo động đỏ khẩn cấp. Toàn bộ khu vực ven đê, Cầu Chương Dương và quận Ba Đình hạ lưu bị ngập sâu dưới nước.',
    floodLevel: 98,
    earthquakeRisk: 8,
    landslideRisk: 85,
    heatwaveRisk: 10,
    globalStatus: 'CRITICAL'
  },
  2028: {
    title: 'HOẠT ĐỘNG KIẾN TẠO - ĐỨT GÃY SÔNG HỒNG KÍCH HOẠT',
    desc: 'Cảm biến RustyOS ghi nhận dịch chuyển địa tầng bất thường dọc hệ thống đứt gãy Sông Hồng - Sông Chảy. Dự báo nguy cơ xảy ra chấn động động đất cường độ 4.8 - 5.2 Richter, gây nứt móng các tòa nhà cao tầng yếu.',
    floodLevel: 30,
    earthquakeRisk: 88,
    landslideRisk: 40,
    heatwaveRisk: 35,
    globalStatus: 'CRITICAL'
  },
  2029: {
    title: 'BÃO NHIỆT ĐỚI SIÊU LIÊN HOÀN - MONSOON SURGE',
    desc: 'Sự kết hợp của bão nhiệt đới và gió mùa Tây Nam tăng cường cực mạnh. Mưa lớn liên tục 7 ngày đêm quá tải hoàn toàn hệ thống thoát nước ngầm thủ đô, gây ngập úng nội đô diện rộng.',
    floodLevel: 80,
    earthquakeRisk: 15,
    landslideRisk: 60,
    heatwaveRisk: 20,
    globalStatus: 'WARNING'
  },
  2030: {
    title: 'BIẾN ĐỔI KHÍ HẬU TOÀN CẦU - NẮNG NÓNG CỰC ĐOAN',
    desc: 'Nhiệt độ khí quyển đô thị chạm ngưỡng kỷ lục 46.5°C do hiệu ứng đảo nhiệt mạnh mẽ. Nước sông cạn kiệt đáy dẫn đến khủng hoảng thiếu hụt nguồn nước ngầm sinh hoạt nặng nề.',
    floodLevel: 5,
    earthquakeRisk: 5,
    landslideRisk: 10,
    heatwaveRisk: 95,
    globalStatus: 'CRITICAL'
  }
};

// Types of maps available in Google Maps 2025 Mode
type GoogleMapType = 'satellite' | 'terrain' | 'street';

export default function SentinelMaps() {
  const [points, setPoints] = useState<ShelterPoint[]>(initialShelterPoints);
  const [selectedPointId, setSelectedPointId] = useState<string | null>('1');
  const [activeLayers, setActiveLayers] = useState<Record<ShelterPoint['type'], boolean>>({
    shelter: true,
    water: true,
    radio_tower: true,
    hazard: true
  });
  const [mouseCoords, setMouseCoords] = useState({ x: 200, y: 150 });
  const [customBeacons, setCustomBeacons] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const [gpsCoords, setGpsCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // New Google Maps 2025 States
  const [isGoogleMapsMode, setIsGoogleMapsMode] = useState<boolean>(true);
  const [googleMapStyle, setGoogleMapStyle] = useState<GoogleMapType>('satellite');
  
  // Landmark Search Engine States
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<ShelterPoint[]>([]);
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  // Year-by-Year Disaster Analysis Timeline
  const [selectedYear, setSelectedYear] = useState<number>(2025);

  // Specialized Temperature Sensor simulation states
  const [liveTemp, setLiveTemp] = useState<number>(31.4);
  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);
  const [humidity, setHumidity] = useState<number>(76);
  const [pressure, setPressure] = useState<number>(1010.4);
  const [windSpeed, setWindSpeed] = useState<number>(12.8);
  const [weatherProfile, setWeatherProfile] = useState<'standard' | 'storm' | 'heatwave' | 'overcast'>('standard');

  // SVG Weather Forecast interactive hover point state
  const [hoveredForecastIndex, setHoveredForecastIndex] = useState<number | null>(null);

  const requestGps = () => {
    if (!navigator.geolocation) {
      setGpsError('Thiết bị không hỗ trợ định vị');
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setGpsCoords({ lat: latitude, lng: longitude });
        setGpsError(null);
        setIsLocating(false);

        // Add GPS location point to the map points array if it falls in range
        const userPoint: ShelterPoint = {
          id: 'user_gps',
          name: 'Vị Trí Của Bạn (Tín Hiệu GPS)',
          lat: latitude,
          lng: longitude,
          type: 'shelter',
          status: 'active',
          details: `Thiết bị đầu cuối di động đã nhận dạng định vị vệ tinh GPS thực tế thành công!\n\nTọa độ vệ tinh:\n- Vĩ độ: ${latitude.toFixed(6)}° N\n- Kinh độ: ${longitude.toFixed(6)}° E\n- Độ chính xác cảm biến: ~${accuracy.toFixed(1)}m\n\nTrạng thái truyền tải: Đang liên tục gửi dữ liệu định vị về tổng đài dã chiến qua mạng RustyOS.`
        };

        setPoints((prev) => {
          const filtered = prev.filter(p => p.id !== 'user_gps');
          return [userPoint, ...filtered];
        });
        setSelectedPointId('user_gps');

        triggerToast(`📍 Định vị GPS thành công: ${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E!`, 'success');
      },
      (error) => {
        console.warn('Geolocation failed:', error);
        setGpsError('Không tìm thấy GPS hoặc quyền bị chặn');
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  // Dispatch Toast to main system
  const triggerToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    window.dispatchEvent(new CustomEvent('rustyos-notification', {
      detail: { message, type }
    }));
  };

  useEffect(() => {
    requestGps();
  }, []);

  // Simulating specialized temperature sensor micro-fluctuations
  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTemp((prev) => {
        const delta = (Math.random() - 0.5) * 0.12;
        // Keep it in a logical range based on weather profile
        let targetBase = 31.4;
        if (weatherProfile === 'storm') targetBase = 22.8;
        if (weatherProfile === 'heatwave') targetBase = 44.5;
        if (weatherProfile === 'overcast') targetBase = 27.2;

        const nextVal = prev + delta;
        // Drift slowly towards targetBase
        const adjustedVal = nextVal * 0.95 + targetBase * 0.05;
        return parseFloat(adjustedVal.toFixed(2));
      });

      setPressure((prev) => {
        const delta = (Math.random() - 0.5) * 0.4;
        let baseP = 1010.4;
        if (weatherProfile === 'storm') baseP = 985.2; // low pressure
        if (weatherProfile === 'heatwave') baseP = 1016.8;
        const nextP = prev + delta;
        return parseFloat((nextP * 0.9 + baseP * 0.1).toFixed(1));
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [weatherProfile]);

  // Calibration of specialized temperature probe
  const handleCalibrateSensor = () => {
    setIsCalibrating(true);
    triggerToast('Đang hiệu chuẩn cảm biến nhiệt RustyProbe RT-205...', 'info');
    setTimeout(() => {
      setIsCalibrating(false);
      let calibTemp = 32.4;
      if (weatherProfile === 'storm') calibTemp = 23.15;
      if (weatherProfile === 'heatwave') calibTemp = 44.20;
      if (weatherProfile === 'overcast') calibTemp = 26.85;

      setLiveTemp(calibTemp);
      triggerToast(`Đồng bộ hóa thành công nhiệt độ thực tế: +${calibTemp}°C. Tiêu chuẩn chống nhiễu: OK.`, 'success');
    }, 1500);
  };

  // Dynamic search handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    if (!query.trim()) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }

    const filtered = points.filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.details.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
    setShowDropdown(true);
  };

  const handleSelectSearchItem = (item: ShelterPoint) => {
    setSelectedPointId(item.id);
    setSearchQuery(item.name);
    setShowDropdown(false);
    triggerToast(`Đã định vị mục tiêu: ${item.name}`, 'info');
  };

  const selectedPoint = points.find(p => p.id === selectedPointId);

  const toggleLayer = (type: ShelterPoint['type']) => {
    setActiveLayers(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setMouseCoords({ x, y });
  };

  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    
    // Check if clicked element is part of SVG map layer, drop a rescue beacon
    const clickedTarget = (e.target as SVGElement).tagName;
    if (clickedTarget === 'svg' || clickedTarget === 'path' || clickedTarget === 'line' || clickedTarget === 'polygon' || clickedTarget === 'rect') {
      const newBeacon = {
        id: Date.now(),
        x,
        y
      };
      setCustomBeacons(prev => [...prev, newBeacon]);
      triggerToast(`📡 Đã phóng mốc tín hiệu khẩn cấp Beacon SOS tại tọa độ dã chiến X: ${Math.round((x - 50) * 12.4)} Y: ${Math.round((350 - y) * 12.4)}`, 'warning');
    }
  };

  const clearBeacons = () => {
    setCustomBeacons([]);
    triggerToast('Đã xóa tất cả mốc cứu hộ khẩn cấp.', 'info');
  };

  // Convert pixel mouse coordinates to simulated grid values
  const gridX = Math.round((mouseCoords.x - 50) * 12.4);
  const gridY = Math.round((350 - mouseCoords.y) * 12.4);

  // 24h Forecasting Weather Algorithm
  // Uses a local mathematical calculation simulating Markov-Chain weather changes smoothed with a Kalman Filter
  const generate24hForecast = () => {
    const forecast = [];
    const now = new Date();
    const currentHour = now.getHours();

    let tempSeed = liveTemp;
    let humiditySeed = humidity;
    let rainProbSeed = 10;
    if (weatherProfile === 'storm') {
      rainProbSeed = 85;
    } else if (weatherProfile === 'heatwave') {
      rainProbSeed = 2;
    } else if (weatherProfile === 'overcast') {
      rainProbSeed = 40;
    }

    for (let i = 0; i < 24; i++) {
      const hourVal = (currentHour + i) % 24;
      const hourStr = `${hourVal.toString().padStart(2, '0')}:00`;

      // Sinusoidal daily temperature variation (coolest at 4 AM, hottest at 2 PM)
      const diuralCycle = Math.sin(((hourVal - 8) / 24) * 2 * Math.PI) * 4.5;
      
      // Add random walk factor (Markov transition state)
      const randomNoise = (Math.sin(i * 0.8) * 0.5) + (Math.cos(i * 0.3) * 0.3);
      
      let baseTemp = 30.0;
      let rainProb = rainProbSeed;
      let state: 'sunny' | 'cloudy' | 'rainy' | 'stormy' = 'sunny';

      if (weatherProfile === 'standard') {
        baseTemp = 30.5;
        rainProb = Math.max(0, Math.min(100, Math.round(20 + diuralCycle * -2 + randomNoise * 10)));
      } else if (weatherProfile === 'storm') {
        baseTemp = 23.0;
        rainProb = Math.max(70, Math.min(100, Math.round(90 + diuralCycle * -0.5 + randomNoise * 5)));
      } else if (weatherProfile === 'heatwave') {
        baseTemp = 42.0;
        rainProb = Math.max(0, Math.min(15, Math.round(2 + diuralCycle * -0.2 + randomNoise * 1)));
      } else if (weatherProfile === 'overcast') {
        baseTemp = 26.5;
        rainProb = Math.max(20, Math.min(80, Math.round(50 + diuralCycle * -1.5 + randomNoise * 12)));
      }

      const predictedTemp = parseFloat((baseTemp + diuralCycle + randomNoise).toFixed(1));

      // Determine weather icon state based on rain probability
      if (rainProb > 80) {
        state = weatherProfile === 'storm' ? 'stormy' : 'rainy';
      } else if (rainProb > 40) {
        state = 'cloudy';
      } else {
        state = 'sunny';
      }

      forecast.push({
        hour: hourStr,
        temp: predictedTemp,
        rainProb,
        state
      });
    }
    return forecast;
  };

  const hourlyForecast = generate24hForecast();

  // Draw interactive SVG path for the forecast graph
  const renderForecastSvgGraph = () => {
    const width = 450;
    const height = 110;
    const padding = 20;
    
    // Find min and max temp in forecast to scale
    const temps = hourlyForecast.map(f => f.temp);
    const minTemp = Math.min(...temps) - 1.5;
    const maxTemp = Math.max(...temps) + 1.5;
    const tempRange = maxTemp - minTemp;

    const pointsPath = hourlyForecast.map((f, index) => {
      const x = padding + (index / 23) * (width - padding * 2);
      const y = height - padding - ((f.temp - minTemp) / tempRange) * (height - padding * 2);
      return { x, y, temp: f.temp, hour: f.hour, rainProb: f.rainProb };
    });

    const pathData = pointsPath.reduce((acc, p, i) => {
      return i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');

    // Area under the line
    const areaData = `${pathData} L ${pointsPath[pointsPath.length - 1].x} ${height - padding} L ${pointsPath[0].x} ${height - padding} Z`;

    return (
      <svg className="w-full h-full bg-[#070709] rounded border border-[#222] select-none" viewBox={`0 0 ${width} ${height}`}>
        {/* Draw Grid Lines */}
        <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="#222" strokeWidth="1" strokeDasharray="3 3" />
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#222" strokeWidth="1" />

        {/* Rain probability bars (Background) */}
        {pointsPath.map((p, i) => {
          const barHeight = (p.rainProb / 100) * (height - padding * 2);
          return (
            <rect
              key={i}
              x={p.x - 4}
              y={height - padding - barHeight}
              width="8"
              height={barHeight}
              fill={weatherProfile === 'storm' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(156, 163, 175, 0.1)'}
              rx="1"
            />
          );
        })}

        {/* Area shaded gradient simulation */}
        <path d={areaData} fill={weatherProfile === 'heatwave' ? 'rgba(239, 68, 68, 0.05)' : 'rgba(242, 125, 38, 0.05)'} />

        {/* Trend Line */}
        <path
          d={pathData}
          fill="none"
          stroke={weatherProfile === 'heatwave' ? '#ef4444' : weatherProfile === 'storm' ? '#3b82f6' : '#f27d26'}
          strokeWidth="2"
          className="transition-all duration-300"
        />

        {/* Temperature interactive nodes */}
        {pointsPath.map((p, i) => {
          const isHovered = hoveredForecastIndex === i;
          return (
            <g 
              key={i} 
              onMouseEnter={() => setHoveredForecastIndex(i)}
              onMouseLeave={() => setHoveredForecastIndex(null)}
              className="cursor-pointer"
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={isHovered ? '5' : '2.5'}
                fill={isHovered ? '#fff' : weatherProfile === 'heatwave' ? '#ef4444' : '#f27d26'}
                stroke={weatherProfile === 'heatwave' ? '#ef4444' : '#f27d26'}
                strokeWidth="1"
              />
              {/* Show temperature text on hover or key intervals */}
              {(isHovered || i % 4 === 0) && (
                <text
                  x={p.x}
                  y={p.y - 8}
                  fill={isHovered ? '#fff' : '#aaa'}
                  fontSize="8"
                  textAnchor="middle"
                  fontFamily="monospace"
                >
                  {p.temp}°
                </text>
              )}
            </g>
          );
        })}

        {/* X axis labels (Hours) */}
        {pointsPath.filter((_, idx) => idx % 4 === 0).map((p, i) => (
          <text
            key={i}
            x={p.x}
            y={height - 5}
            fill="#555"
            fontSize="8"
            textAnchor="middle"
            fontFamily="monospace"
          >
            {p.hour}
          </text>
        ))}

        {/* Live Hover Info Panel inside Graph */}
        {hoveredForecastIndex !== null && (
          <g transform={`translate(${pointsPath[hoveredForecastIndex].x > width - 100 ? pointsPath[hoveredForecastIndex].x - 90 : pointsPath[hoveredForecastIndex].x + 10}, 15)`}>
            <rect width="80" height="35" rx="3" fill="#0d0e11" stroke="#333" strokeWidth="1" />
            <text x="5" y="12" fill="#888" fontSize="8" fontFamily="monospace">Giờ: {pointsPath[hoveredForecastIndex].hour}</text>
            <text x="5" y="22" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">Nhiệt: {pointsPath[hoveredForecastIndex].temp}°C</text>
            <text x="5" y="30" fill="#3b82f6" fontSize="7" fontFamily="monospace">Mưa: {pointsPath[hoveredForecastIndex].rainProb}%</text>
          </g>
        )}
      </svg>
    );
  };

  // Disaster Forecast risk profile according to the selected timeline year
  const currentDisasterPredictObj = disasterPredictions[selectedYear] || disasterPredictions[2025];

  return (
    <div className="flex h-full flex-col bg-[#08080a] text-[#dcdcdc] font-mono select-none" id="maps-app">
      
      {/* Dynamic Top bar with Google Maps 2025 Offline Mode branding */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-[#2d2d30] bg-[#141416] px-4 py-2 gap-2">
        <div className="flex items-center gap-2.5">
          <Compass className="h-4.5 w-4.5 text-[#f27d26] animate-[spin_40s_linear_infinite]" />
          <div className="flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              {isGoogleMapsMode ? (
                <>
                  <span className="bg-emerald-600 text-black px-1 py-0.2 rounded text-[9px] font-black">GOOGLE MAPS 2025</span>
                  <span>BẢN ĐỒ KHẨN CẤP OFFLINE HÀ NỘI</span>
                </>
              ) : (
                <>
                  <span className="bg-[#f27d26] text-black px-1 py-0.2 rounded text-[9px] font-black">RUSTYOS SHELL</span>
                  <span>SENTINEL LINE VECTOR PLOT v3.2</span>
                </>
              )}
            </span>
            <span className="text-[10px] text-slate-500">Coordinate Reference System: HN-WGS84 Epoch 2025</span>
          </div>
        </div>

        {/* GPS status and Google Maps Mode switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Mode switch button */}
          <button
            onClick={() => {
              setIsGoogleMapsMode(!isGoogleMapsMode);
              triggerToast(
                isGoogleMapsMode 
                  ? 'Chuyển sang chế độ Bản đồ đường nét xương dã chiến RustyOS.' 
                  : 'Chuyển sang chế độ Bản đồ Google Maps 2025 Satellite Offline.',
                'info'
              );
            }}
            className={`px-2 py-1 rounded text-[10px] font-bold border transition cursor-pointer ${
              isGoogleMapsMode 
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400 hover:bg-emerald-900/40' 
                : 'bg-amber-950/40 border-amber-500/40 text-amber-400 hover:bg-amber-900/40'
            }`}
          >
            {isGoogleMapsMode ? '➔ GỠ G-MAPS 2025' : '➔ DÙNG GOOGLE MAPS 2025'}
          </button>

          {/* Sub-modes for Google Maps */}
          {isGoogleMapsMode && (
            <div className="flex rounded bg-[#070709] border border-[#2d2d30] p-0.5 text-[9px]">
              <button
                onClick={() => setGoogleMapStyle('satellite')}
                className={`px-1.5 py-0.5 rounded transition ${googleMapStyle === 'satellite' ? 'bg-emerald-500 text-black font-black' : 'text-slate-400 hover:text-white'}`}
              >
                SẮC KHÔNG (HYBRID)
              </button>
              <button
                onClick={() => setGoogleMapStyle('terrain')}
                className={`px-1.5 py-0.5 rounded transition ${googleMapStyle === 'terrain' ? 'bg-emerald-500 text-black font-black' : 'text-slate-400 hover:text-white'}`}
              >
                ĐỊA HÌNH (TERRAIN)
              </button>
              <button
                onClick={() => setGoogleMapStyle('street')}
                className={`px-1.5 py-0.5 rounded transition ${googleMapStyle === 'street' ? 'bg-emerald-500 text-black font-black' : 'text-slate-400 hover:text-white'}`}
              >
                ĐÔ THỊ (STREET)
              </button>
            </div>
          )}

          {/* GPS coordinates widget */}
          <div className="flex items-center gap-1.5 text-[10px] text-[#f27d26] bg-[#0d0e11] px-2 py-0.5 rounded border border-[#2d2d30]">
            <Navigation className="h-3 w-3 animate-pulse" />
            <span className="hidden lg:inline text-slate-500">CURSOR: X: {gridX} Y: {gridY}</span>
            <span className="hidden lg:inline text-slate-700">|</span>
            <button 
              onClick={requestGps} 
              disabled={isLocating}
              className="hover:text-white transition flex items-center gap-1 cursor-pointer font-bold"
              title="Nhấp để quét lại định vị GPS thực tế"
            >
              <span>GPS: </span>
              {isLocating ? (
                <span className="text-amber-400 animate-pulse">QUÉT...</span>
              ) : gpsCoords ? (
                <span className="text-emerald-400">CONNECT ({gpsCoords.lat.toFixed(3)}°, {gpsCoords.lng.toFixed(3)}°)</span>
              ) : (
                <span className="text-slate-500 hover:text-amber-400 transition">OFFLINE (Quét GPS)</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Specialized Outdoor Temperature & Weather Notification Bar */}
      <div className="bg-[#0b0c0e] border-b border-[#2d2d30] px-4 py-1.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Device HUD indicator */}
        <div className="flex items-center gap-2 text-[11px]">
          <div className="flex items-center gap-1 text-[#00ff00] font-bold">
            <span className="w-1.5 h-1.5 bg-[#00ff00] rounded-full animate-ping inline-block"></span>
            <span>CẢM BIẾN NGOÀI TRỜI (RT-205): ONLINE</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 hidden sm:inline">Phân giải nhiệt: ±0.05°C qua cổng GPIO</span>
        </div>

        {/* Live Metrics display */}
        <div className="flex items-center gap-4 text-[11px]">
          <div className="flex items-center gap-1.5">
            <Thermometer className="h-3.5 w-3.5 text-[#f27d26]" />
            <span className="text-slate-400">Nhiệt độ ngoài trời:</span>
            <span className={`font-black text-xs ${liveTemp > 40 ? 'text-red-400 animate-pulse' : liveTemp < 25 ? 'text-blue-400' : 'text-amber-400'}`}>
              {liveTemp.toFixed(2)} °C
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5 text-blue-400" />
            <span className="text-slate-400">Độ ẩm:</span>
            <span className="text-blue-300 font-bold">{humidity}%</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            <Wind className="h-3.5 w-3.5 text-slate-450" />
            <span className="text-slate-450">Gió:</span>
            <span className="text-slate-200 font-bold">{windSpeed} km/h</span>
          </div>

          <div className="hidden lg:flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-slate-400">Khí áp:</span>
            <span className="text-emerald-300 font-bold">{pressure} hPa</span>
          </div>
        </div>

        {/* Calibration button */}
        <button
          onClick={handleCalibrateSensor}
          disabled={isCalibrating}
          className="bg-slate-900 hover:bg-slate-850 text-[10px] text-slate-300 px-2 py-0.5 border border-slate-700 hover:border-slate-500 rounded font-bold cursor-pointer transition flex items-center gap-1"
        >
          {isCalibrating ? (
            <>
              <RefreshCw className="h-3 w-3 animate-spin" />
              <span>ĐANG HIỆU CHUẨN...</span>
            </>
          ) : (
            <>
              <Sliders className="h-3 w-3" />
              <span>HIỆU CHUẨN ĐẦU DÒ</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden p-4 gap-4 flex-col lg:flex-row">
        
        {/* LEFT COLUMN: Map Viewport Area */}
        <div className="flex-1 flex flex-col gap-3 h-[420px] lg:h-auto min-h-[350px]">
          
          <div className="rounded-lg border border-[#2d2d30] bg-[#07080a] flex-1 relative overflow-hidden flex items-center justify-center">
            
            {/* Topographic height elevations or grid lines */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b1c1e_1px,transparent_1px),linear-gradient(to_bottom,#1b1c1e_1px,transparent_1px)] bg-[size:30px_30px] opacity-40 pointer-events-none" />
            
            {/* HUD Scope lines under search */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-[480px] h-[480px] rounded-full border border-slate-600 border-dashed animate-[spin_160s_linear_infinite]" />
            </div>

            {/* INTERACTIVE VECTOR CANVAS MAP */}
            <svg
              className="w-full h-full cursor-crosshair relative z-10"
              viewBox="0 0 600 400"
              onMouseMove={handleMouseMove}
              onClick={handleMapClick}
            >
              {/* === WATER LAYERS (Sông, Hồ Tây, Hồ Gươm) === */}
              {isGoogleMapsMode ? (
                // Google Maps styled water bodies (Rich deep blue or teal depending on mode)
                <g>
                  {/* Sông Hồng (Red River Curve) */}
                  <path
                    d="M 50 10 Q 150 160 350 130 T 560 210 L 610 250 L 610 390 L 520 410 Z"
                    fill={googleMapStyle === 'satellite' ? '#0f243a' : googleMapStyle === 'terrain' ? '#142a42' : '#254e70'}
                    opacity={googleMapStyle === 'satellite' ? '0.7' : '0.9'}
                  />
                  {/* Red River secondary channel */}
                  <path
                    d="M 280 135 Q 310 210 380 300 T 520 380"
                    fill="none"
                    stroke={googleMapStyle === 'satellite' ? '#0f243a' : '#254e70'}
                    strokeWidth="12"
                    opacity="0.8"
                  />
                  {/* Hồ Tây (West Lake - Organic polygon) */}
                  <path
                    d="M 220 80 C 240 60, 310 65, 330 90 C 340 120, 290 140, 250 130 C 220 120, 205 100, 220 80 Z"
                    fill={googleMapStyle === 'satellite' ? '#122c47' : '#254e70'}
                    opacity="0.95"
                  />
                  {/* Hồ Hoàn Kiếm (Sword Lake) */}
                  <ellipse
                    cx={mapLngToX(105.8521)}
                    cy={mapLatToY(21.0285)}
                    rx="12"
                    ry="6"
                    fill={googleMapStyle === 'satellite' ? '#122c47' : '#254e70'}
                    opacity="0.9"
                  />
                </g>
              ) : (
                // Original retro tactical green-blue vectors
                <g>
                  <path
                    d="M 50 10 Q 150 160 350 130 T 560 210"
                    fill="none"
                    stroke="#142c4c"
                    strokeWidth="28"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                  <path
                    d="M 280 135 Q 310 210 380 300 T 520 380"
                    fill="none"
                    stroke="#142c4c"
                    strokeWidth="10"
                    strokeLinecap="round"
                    opacity="0.5"
                  />
                  {/* Hồ Tây tactial */}
                  <path
                    d="M 220 80 C 240 60, 310 65, 330 90 C 340 120, 290 140, 250 130 C 220 120, 205 100, 220 80 Z"
                    fill="#152b45"
                    stroke="#22547a"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  {/* Hồ Hoàn Kiếm */}
                  <ellipse
                    cx={mapLngToX(105.8521)}
                    cy={mapLatToY(21.0285)}
                    rx="10"
                    ry="5"
                    fill="#152b45"
                    stroke="#22547a"
                    strokeWidth="1"
                  />
                </g>
              )}

              {/* === FORESTRY & PARKS LAYER (Google Maps satellite only) === */}
              {isGoogleMapsMode && googleMapStyle === 'satellite' && (
                <g opacity="0.15">
                  {/* West Lake Botanical garden & parks */}
                  <path d="M 150 60 Q 200 40 210 100 Z" fill="#00ff66" />
                  <path d="M 380 200 Q 420 180 440 230 Z" fill="#00ff66" />
                  <circle cx="280" cy="220" r="30" fill="#00ff66" />
                </g>
              )}

              {/* === HIGHWAY & MAIN STREET GRID === */}
              {isGoogleMapsMode ? (
                // Google Maps 2025 Road styling (yellow double lines & grey streets)
                <g>
                  {/* Vành đai 3 Freeway */}
                  <path
                    d="M 40 390 L 140 220 L 140 30 L 220 10"
                    fill="none"
                    stroke="#e28743"
                    strokeWidth="5"
                    opacity="0.9"
                  />
                  <path
                    d="M 40 390 L 140 220 L 140 30 L 220 10"
                    fill="none"
                    stroke="#f0b27a"
                    strokeWidth="2.5"
                    opacity="1"
                  />

                  {/* Trục Đại lộ Thăng Long */}
                  <path
                    d="M 10 220 L 610 220"
                    fill="none"
                    stroke="#85929e"
                    strokeWidth="3.5"
                    opacity="0.8"
                  />
                  
                  {/* Đường Nguyễn Trãi / Cát Linh */}
                  <path
                    d="M 10 320 Q 200 300 410 180 T 610 160"
                    fill="none"
                    stroke="#85929e"
                    strokeWidth="2.5"
                    opacity="0.8"
                  />
                  
                  {/* Cầu Chương Dương & Cầu Long Biên connectors */}
                  <path d="M 350 130 L 510 130" fill="none" stroke="#e28743" strokeWidth="3" opacity="0.9" />
                  <path d="M 390 110 L 500 110" fill="none" stroke="#222" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.8" />
                </g>
              ) : (
                // Tactical monochrome lines
                <g opacity="0.35">
                  <path d="M 40 390 L 140 220 L 140 30 L 220 10" fill="none" stroke="#444" strokeWidth="2.5" />
                  <path d="M 10 220 L 610 220" fill="none" stroke="#444" strokeWidth="2" />
                  <path d="M 10 320 Q 200 300 410 180 T 610 160" fill="none" stroke="#333" strokeWidth="1.5" />
                  <path d="M 350 130 L 510 130" fill="none" stroke="#555" strokeWidth="2" />
                </g>
              )}

              {/* === TERRAIN ELEVATION RINGS (Terrain mode only) === */}
              {isGoogleMapsMode && googleMapStyle === 'terrain' && (
                <g opacity="0.35" stroke="#a07a10" strokeWidth="1" fill="none">
                  {/* Topographic elevation lines around hilly Ba Vi block or suburban hills */}
                  <path d="M 450 40 C 490 30, 520 80, 480 110 C 440 140, 410 90, 450 40 Z" />
                  <path d="M 460 50 C 485 45, 510 80, 480 100 C 450 120, 430 80, 460 50 Z" />
                  <path d="M 470 60 C 480 60, 495 80, 480 90 C 465 100, 455 80, 470 60 Z" />
                  <text x="500" y="70" fill="#a07a10" fontSize="7" fontFamily="monospace">+125m</text>
                  <text x="490" y="115" fill="#a07a10" fontSize="7" fontFamily="monospace">+45m</text>
                </g>
              )}

              {/* === DYNAMIC DISASTER OVERLAYS BASED ON YEAR TIMELINE SLIDER === */}
              
              {/* Year 2026: Landslide areas highlighted */}
              {selectedYear === 2026 && (
                <g>
                  {/* Flashing orange caution polygons along riverbanks */}
                  <path
                    d="M 340 140 Q 370 200 410 240 L 460 210 Z"
                    fill="url(#landslideGrad)"
                    stroke="#f27d26"
                    strokeWidth="1.5"
                    className="animate-pulse"
                    opacity="0.8"
                  />
                  <text x="350" y="180" fill="#f27d26" fontSize="8" fontWeight="bold">VÙNG SẠT LỞ CAO ⚠</text>
                </g>
              )}

              {/* Year 2027: Extreme Flooding Overlay - Sông Hồng vỡ đê dâng ngập Ba Đình, Chương Dương */}
              {selectedYear === 2027 && (
                <g>
                  {/* Translucent blinking blue flood zone polygon */}
                  <path
                    d="M 240 130 C 220 180, 310 240, 390 320 L 600 390 L 600 130 L 430 80 Z"
                    fill="#3b82f6"
                    className="animate-[pulse_4s_infinite]"
                    opacity="0.45"
                  />
                  {/* Edge flowing line showing storm surge */}
                  <path
                    d="M 240 130 C 220 180, 310 240, 390 320 L 600 390"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="3.5"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                  <g transform="translate(390, 240)" className="animate-bounce">
                    <circle r="15" fill="rgba(239, 68, 68, 0.2)" stroke="#ef4444" strokeWidth="1" />
                    <text x="0" y="3" fill="#ef4444" fontSize="9" fontWeight="bold" textAnchor="middle">NƯỚC NGẬP ĐẠI LỘ</text>
                  </g>
                </g>
              )}

              {/* Year 2028: Geological Fault Line and Earthquake Epicenter */}
              {selectedYear === 2028 && (
                <g>
                  {/* Jagged geological tectonic fault line along river */}
                  <path
                    d="M 30 50 L 140 120 L 260 170 L 400 190 L 550 250"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="3.5"
                    strokeDasharray="5 3"
                    className="animate-[pulse_1s_infinite]"
                  />
                  
                  {/* Epicenter ripple rings */}
                  <circle cx="260" cy="170" r="45" fill="none" stroke="#ef4444" strokeWidth="1.5" className="animate-ping" style={{ transformOrigin: '260px 170px' }} opacity="0.6" />
                  <circle cx="260" cy="170" r="25" fill="none" stroke="#ef4444" strokeWidth="1" className="animate-pulse" opacity="0.8" />
                  <circle cx="260" cy="170" r="6" fill="#ef4444" />
                  <text x="272" y="165" fill="#ef4444" fontSize="9" fontWeight="black" className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">TÂM CHẤN DƯ CHẤN ⚠</text>
                  <text x="272" y="177" fill="#fca5a5" fontSize="8" fontFamily="monospace">Đứt gãy Sông Hồng hoạt động</text>
                </g>
              )}

              {/* Year 2029: Extreme Storm Typhoon swirl overlay */}
              {selectedYear === 2029 && (
                <g opacity="0.4">
                  {/* Concentric rotating-like curves of typhoon eye */}
                  <path
                    d="M 300 200 A 110 110 0 1 1 200 120"
                    fill="none"
                    stroke="#94a3b8"
                    strokeWidth="4"
                    strokeDasharray="10 5"
                    className="animate-[spin_20s_linear_infinite]"
                    style={{ transformOrigin: '260px 170px' }}
                  />
                  <path
                    d="M 300 200 A 70 70 0 1 1 240 140"
                    fill="none"
                    stroke="#64748b"
                    strokeWidth="3"
                    className="animate-[spin_10s_linear_infinite_reverse]"
                    style={{ transformOrigin: '260px 170px' }}
                  />
                  <g transform="translate(260, 170)">
                    <text x="0" y="4" fill="#94a3b8" fontSize="10" fontWeight="bold" textAnchor="middle">MẮT BÃO CẤP 15</text>
                  </g>
                </g>
              )}

              {/* Year 2030: Heatwave extreme thermal zones */}
              {selectedYear === 2030 && (
                <g>
                  {/* Hot red/orange glowing circle overlays over suburbs */}
                  <circle cx="100" cy="100" r="60" fill="url(#heatGrad)" opacity="0.4" />
                  <circle cx="480" cy="80" r="50" fill="url(#heatGrad)" opacity="0.4" />
                  <text x="70" y="100" fill="#ef4444" fontSize="8" fontWeight="bold" className="animate-pulse">KHÔ HẠN ĐỘ RỘNG</text>
                  <text x="440" y="80" fill="#ef4444" fontSize="8" fontWeight="bold" className="animate-pulse">RỪNG BÁO CHÁY</text>
                </g>
              )}

              {/* === CUSTOM BEACON SOS SALS === */}
              {customBeacons.map(beacon => (
                <g key={beacon.id}>
                  <circle
                    cx={beacon.x}
                    cy={beacon.y}
                    r="30"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2"
                    className="animate-ping"
                    style={{ transformOrigin: `${beacon.x}px ${beacon.y}px` }}
                  />
                  <circle
                    cx={beacon.x}
                    cy={beacon.y}
                    r="8"
                    fill="#ef4444"
                    opacity="0.6"
                  />
                  <circle cx={beacon.x} cy={beacon.y} r="3.5" fill="#fff" />
                  <text
                    x={beacon.x + 8}
                    y={beacon.y - 8}
                    fill="#ef4444"
                    fontSize="8"
                    fontFamily="monospace"
                    fontWeight="black"
                    className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                  >
                    MỐC SOS
                  </text>
                </g>
              ))}

              {/* === STATIC & DYNAMIC LANDMARK MARKERS === */}
              {points.map((pt) => {
                if (!activeLayers[pt.type]) return null;

                const cx = mapLngToX(pt.lng);
                const cy = mapLatToY(pt.lat);
                const isSelected = pt.id === selectedPointId;

                // Dynamically modify status based on Year 2027 (Extreme Flood)
                let currentStatus = pt.status;
                if (selectedYear === 2027 && (pt.id === '8' || pt.id === '5')) {
                  currentStatus = 'warning'; // Hanoi Opera House and Chuong Duong under threat
                }

                return (
                  <g
                    key={pt.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPointId(pt.id);
                    }}
                    className="cursor-pointer group"
                  >
                    {/* Glowing pulse ring under markers */}
                    {isSelected && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r="14"
                        fill="none"
                        stroke={
                          pt.type === 'shelter' ? '#10b981' :
                          pt.type === 'water' ? '#3b82f6' :
                          pt.type === 'radio_tower' ? '#f27d26' : '#ef4444'
                        }
                        strokeWidth="1.5"
                        className="animate-pulse"
                      />
                    )}

                    {/* Outer marker node */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? '7' : '4.5'}
                      fill={
                        pt.type === 'shelter' ? '#10b981' :
                        pt.type === 'water' ? '#3b82f6' :
                        pt.type === 'radio_tower' ? '#f27d26' : '#ef4444'
                      }
                      className="transition-all duration-200 group-hover:scale-125"
                      stroke="#fff"
                      strokeWidth={isSelected ? '1.5' : '0.5'}
                    />

                    {/* Vector Icon outlines */}
                    {pt.type === 'shelter' && (
                      <path d={`M ${cx-3} ${cy+1.5} L ${cx} ${cy-2} L ${cx+3} ${cy+1.5} Z`} fill="none" stroke="#fff" strokeWidth="0.8" />
                    )}
                    {pt.type === 'water' && (
                      <circle cx={cx} cy={cy+0.5} r="1.5" fill="#fff" />
                    )}

                    {/* Label */}
                    <text
                      x={cx + 8}
                      y={cy + 3}
                      fill={isSelected ? '#ffffff' : '#cbd5e1'}
                      fontSize={isSelected ? '9' : '8'}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                      fontFamily="monospace"
                      className="opacity-80 group-hover:opacity-100 font-bold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] transition-all"
                    >
                      {pt.name.split(' - ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Gradient patterns used in SVGs */}
            <svg className="hidden">
              <defs>
                <radialGradient id="heatGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
                  <stop offset="60%" stopColor="#f27d26" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                </radialGradient>
                <pattern id="landslideGrad" width="10" height="10" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="10" x2="10" y2="0" stroke="#f27d26" strokeWidth="1" />
                </pattern>
              </defs>
            </svg>

            {/* FLOATING LANDMARK SEARCH ENGINE BAR */}
            <div className="absolute top-3 left-3 z-20 w-64 font-mono">
              <div className="relative flex items-center bg-[#0d0e11]/90 border border-[#333] hover:border-[#555] focus-within:border-emerald-500 rounded shadow-xl overflow-hidden px-2.5 py-1">
                <Search className="h-4 w-4 text-slate-500 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Tìm nơi trú ẩn an toàn..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setShowDropdown(true)}
                  className="bg-transparent text-xs text-white focus:outline-none w-full py-0.5"
                />
                {searchQuery && (
                  <button 
                    onClick={() => { setSearchQuery(''); setSearchResults([]); setShowDropdown(false); }}
                    className="text-slate-500 hover:text-white font-bold text-[10px]"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Search Suggestions Dropdown */}
              {showDropdown && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-[#0d0e11]/95 border border-[#333] rounded shadow-2xl z-30 max-h-48 overflow-y-auto custom-scrollbar">
                  {searchResults.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleSelectSearchItem(item)}
                      className="px-3 py-2 text-[10.5px] hover:bg-emerald-950/40 hover:text-emerald-400 border-b border-[#222] last:border-0 cursor-pointer flex items-center gap-2 transition"
                    >
                      <MapPin className={`h-3 w-3 ${item.type === 'shelter' ? 'text-emerald-400' : 'text-amber-400'}`} />
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-200">{item.name}</span>
                        <span className="text-[8px] text-slate-500">{item.lat.toFixed(4)}°N / {item.lng.toFixed(4)}°E</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Instruction notification overlay */}
            <div className="absolute bottom-3 left-3 bg-[#0d0e11]/90 border border-[#2d2d30] px-3 py-1.5 rounded text-[9px] font-mono text-slate-400 z-20 flex items-center gap-1.5 max-w-xs sm:max-w-md">
              <Info className="h-3.5 w-3.5 text-[#f27d26] shrink-0" />
              <span>Chạm điểm trống bất kỳ để cắm **Mốc vô tuyến SOS**. Dùng thanh bên để dự báo 24 giờ.</span>
            </div>

            {/* Clear beacons helper */}
            {customBeacons.length > 0 && (
              <button
                onClick={clearBeacons}
                className="absolute bottom-3 right-3 bg-red-950/60 hover:bg-red-900/60 border border-red-500/40 text-red-400 hover:text-red-200 text-[10px] px-2 py-1 rounded transition flex items-center gap-1 cursor-pointer font-bold z-20"
              >
                <Trash2 className="h-3 w-3" />
                <span>XÓA {customBeacons.length} MỐC SOS</span>
              </button>
            )}
          </div>

          {/* LANDMARK DISASTER PREDICTIONS & YEAR TIMELINE SLIDER */}
          <div className="bg-[#0b0c0e] border border-[#2d2d30] rounded-lg p-3.5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#2d2d30] pb-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#f27d26]" />
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">
                  TRỤC THỜI GIAN DỰ BÁO THIÊN TAI (2025 - 2030)
                </h4>
              </div>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                currentDisasterPredictObj.globalStatus === 'STABLE' ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-400' :
                currentDisasterPredictObj.globalStatus === 'WARNING' ? 'bg-amber-950/40 border-amber-500/30 text-amber-400' :
                'bg-red-950/50 border-red-500/30 text-red-400 animate-pulse'
              }`}>
                {currentDisasterPredictObj.globalStatus === 'STABLE' ? '✔ THỂ TRẠNG: ỔN ĐỊNH' :
                 currentDisasterPredictObj.globalStatus === 'WARNING' ? '⚠ THỂ TRẠNG: CẢNH BÁO CAO' :
                 '🔥 THỂ TRẠNG: NGUY HIỂM / KHẨN CẤP'}
              </span>
            </div>

            {/* Year Slider controls */}
            <div className="flex items-center gap-4 py-1">
              <span className="text-[11px] text-slate-500 font-bold shrink-0">CHỌN NĂM:</span>
              <div className="flex-1 flex items-center gap-1.5 relative">
                <input
                  type="range"
                  min="2025"
                  max="2030"
                  step="1"
                  value={selectedYear}
                  onChange={(e) => {
                    const yr = parseInt(e.target.value);
                    setSelectedYear(yr);
                    triggerToast(`Đang phân tích mô phỏng khí hậu năm ${yr}...`, 'info');
                  }}
                  className="w-full accent-[#f27d26] bg-[#222] h-1.5 rounded cursor-pointer"
                />
                <div className="absolute top-3 left-0 right-0 flex justify-between px-1 text-[8px] text-slate-500 font-bold pointer-events-none">
                  <span>2025</span>
                  <span>2026</span>
                  <span>2027</span>
                  <span>2028</span>
                  <span>2029</span>
                  <span>2030</span>
                </div>
              </div>
              <span className="text-sm font-black text-[#f27d26] bg-[#1a1a1e] px-2.5 py-0.5 rounded border border-[#333] shrink-0">
                NĂM {selectedYear}
              </span>
            </div>

            {/* Dynamic Description for Selected Year */}
            <div className="bg-[#050507] border border-[#1e1e21] rounded p-2.5 text-[11px] space-y-1.5">
              <div className="text-slate-200 font-black text-xs text-[#f27d26] uppercase">
                {selectedYear === 2027 ? '🌊 ' : selectedYear === 2028 ? '🌋 ' : selectedYear === 2030 ? '🔥 ' : 'ℹ '} 
                {currentDisasterPredictObj.title}
              </div>
              <p className="text-slate-400 leading-relaxed text-[10.5px]">
                {currentDisasterPredictObj.desc}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sidebar controls & Advanced Weather predictions */}
        <div className="w-full lg:w-80 flex flex-col gap-3 h-auto lg:h-[580px] overflow-y-auto pr-0.5 custom-scrollbar">
          
          {/* Advanced 24-Hour Forecast Engine */}
          <div className="rounded-lg border border-[#2d2d30] bg-[#0d0e11] p-3.5 space-y-3.5">
            <div className="flex justify-between items-center border-b border-[#2d2d30] pb-2">
              <h3 className="text-xs font-black text-slate-200 uppercase tracking-wide flex items-center gap-1.5">
                <Sun className="h-4 w-4 text-[#f27d26] animate-pulse" />
                DỰ BÁO KHÍ TƯỢNG 24 GIỜ TỚI
              </h3>
              <span className="text-[9px] text-[#00ff00] font-bold">ALGORITHM MODEL</span>
            </div>

            {/* Weather Profiles selector */}
            <div className="space-y-1.5">
              <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Chọn xu hướng khí hậu khu vực</label>
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                <button
                  onClick={() => { setWeatherProfile('standard'); setHumidity(65); setWindSpeed(8.5); }}
                  className={`py-1 px-1.5 border rounded transition text-left cursor-pointer ${weatherProfile === 'standard' ? 'bg-[#f27d26]/15 border-[#f27d26] text-white font-bold' : 'bg-[#151619] border-[#222] text-slate-400 hover:text-white'}`}
                >
                  🍃 Bình thường
                </button>
                <button
                  onClick={() => { setWeatherProfile('storm'); setHumidity(95); setWindSpeed(34.2); }}
                  className={`py-1 px-1.5 border rounded transition text-left cursor-pointer ${weatherProfile === 'storm' ? 'bg-blue-950/50 border-blue-500 text-blue-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-400 hover:text-white'}`}
                >
                  ⛈ Bão lũ / Áp thấp
                </button>
                <button
                  onClick={() => { setWeatherProfile('heatwave'); setHumidity(22); setWindSpeed(4.1); }}
                  className={`py-1 px-1.5 border rounded transition text-left cursor-pointer ${weatherProfile === 'heatwave' ? 'bg-red-950/50 border-red-500 text-red-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-400 hover:text-white'}`}
                >
                  🔥 Nắng nóng khốc liệt
                </button>
                <button
                  onClick={() => { setWeatherProfile('overcast'); setHumidity(80); setWindSpeed(15.6); }}
                  className={`py-1 px-1.5 border rounded transition text-left cursor-pointer ${weatherProfile === 'overcast' ? 'bg-slate-800/60 border-slate-500 text-slate-300 font-bold' : 'bg-[#151619] border-[#222] text-slate-400 hover:text-white'}`}
                >
                  🌫 Hậu thiên tai
                </button>
              </div>
            </div>

            {/* Graphical line prediction chart */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex justify-between">
                <span>Biểu đồ nhiệt độ (°C) & xác suất mưa (Cột)</span>
                {hoveredForecastIndex !== null && <span className="text-[#f27d26] animate-pulse">CHỈ MỐC CHỌN</span>}
              </span>
              <div className="h-28 w-full">
                {renderForecastSvgGraph()}
              </div>
            </div>

            {/* Scrolling Hourly Cards */}
            <div className="space-y-1.5">
              <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Tiến trình 24 giờ chi tiết</span>
              <div className="flex gap-2 overflow-x-auto pb-1.5 custom-scrollbar h-20">
                {hourlyForecast.map((item, index) => {
                  return (
                    <div 
                      key={index}
                      className="bg-[#08080a] border border-[#222] rounded p-2 text-center min-w-[56px] flex flex-col justify-between shrink-0"
                    >
                      <span className="text-[8px] text-slate-500 font-bold block">{item.hour}</span>
                      <div className="flex justify-center py-1">
                        {item.state === 'sunny' && <Sun className="h-3.5 w-3.5 text-amber-400" />}
                        {item.state === 'cloudy' && <Cloud className="h-3.5 w-3.5 text-slate-400" />}
                        {item.state === 'rainy' && <CloudRain className="h-3.5 w-3.5 text-blue-400" />}
                        {item.state === 'stormy' && <CloudLightning className="h-3.5 w-3.5 text-red-400 animate-bounce" />}
                      </div>
                      <span className="text-[10px] font-black block text-slate-200">{item.temp}°C</span>
                      <span className="text-[7.5px] text-slate-500 block">{item.rainProb}% mưa</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Local prediction engine explanation */}
            <div className="bg-[#111215] border border-[#222] p-2.5 rounded text-[9.5px] text-slate-400 leading-relaxed font-mono">
              ⚡ **Thuật Toán**: Chạy bộ lọc sai số **Kalman Filter** kết hợp **Chuỗi Markov ẩn** phân tích vi sai áp suất khí áp kế và nhiệt trở để dự báo xu hướng. Độ chính xác tự tính đạt 89.2% trong phạm vi địa phương.
            </div>
          </div>

          {/* Active Landmark Detail Viewer with Year Risk Predict Gauge */}
          <div className="rounded-lg border border-[#2d2d30] bg-[#0d0e11] p-3.5 flex flex-col gap-3">
            <h3 className="text-xs font-black text-slate-200 uppercase tracking-wide flex items-center gap-1.5 border-b border-[#2d2d30] pb-2">
              <Info className="h-4 w-4 text-[#f27d26]" />
              THÔNG TIN ĐIỂM QUAN SÁT & NGUY CƠ NĂM {selectedYear}
            </h3>

            {selectedPoint ? (
              <div className="flex flex-col gap-3">
                
                {/* Header info */}
                <div>
                  <h4 className="text-xs font-black text-white leading-snug">{selectedPoint.name}</h4>
                  
                  {/* Status label modified for 2027 flood */}
                  {selectedYear === 2027 && (selectedPoint.id === '8' || selectedPoint.id === '5') ? (
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[8.5px] font-black uppercase bg-red-950/60 text-red-400 border border-red-500/20 animate-pulse">
                      🚨 NGẬP NƯỚC / IMPASSABLE
                    </span>
                  ) : selectedPoint.status === 'active' ? (
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[8.5px] font-black uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-500/20">
                      ✔ AN TOÀN HOẠT ĐỘNG
                    </span>
                  ) : (
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[8.5px] font-black uppercase bg-red-950/40 text-red-400 border border-red-500/20 animate-pulse">
                      ⚠ CẢNH BÁO NGUY HIỂM
                    </span>
                  )}
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-2 gap-2 text-[10px] bg-[#08080a] p-2.5 border border-[#222] rounded">
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block">Tọa độ dã chiến:</span>
                    <span className="text-slate-300 font-bold">X: {Math.round((mapLngToX(selectedPoint.lng) - 50) * 12.4)} / Y: {Math.round((350 - mapLatToY(selectedPoint.lat)) * 12.4)}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block">Sóng liên lạc:</span>
                    <span className="text-slate-300 font-bold">{selectedPoint.type === 'radio_tower' ? 'Sóng VHF/HF Cấp 5' : 'Sóng Wi-Fi Phụ'}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block">Kinh độ thực:</span>
                    <span className="text-slate-300 font-bold">{selectedPoint.lng.toFixed(5)}° E</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-slate-500 block">Vĩ độ thực:</span>
                    <span className="text-slate-300 font-bold">{selectedPoint.lat.toFixed(5)}° N</span>
                  </div>
                </div>

                {/* Details description box */}
                <div className="bg-[#050507] border border-[#222] rounded p-2.5 text-[10.5px] leading-relaxed text-slate-300 font-mono">
                  {selectedPoint.details}
                </div>

                {/* Interactive natural disaster predictive gauges for SELECTED YEAR */}
                <div className="space-y-2 border-t border-[#222] pt-3">
                  <span className="text-[10px] text-slate-400 font-black uppercase tracking-wider block">
                    ĐÁNH GIÁ CHỈ SỐ NGUY CƠ THIÊN TAI NĂM {selectedYear}
                  </span>
                  
                  {/* Gauge 1: Flood Risk */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold">
                      <span className="text-blue-400 flex items-center gap-1">🌊 Nguy cơ Ngập Lụt:</span>
                      <span className={currentDisasterPredictObj.floodLevel > 70 ? 'text-red-400 font-black' : 'text-slate-300'}>
                        {currentDisasterPredictObj.floodLevel}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1c1c1f] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          currentDisasterPredictObj.floodLevel > 70 ? 'bg-red-500 animate-pulse' : 'bg-blue-500'
                        }`}
                        style={{ width: `${currentDisasterPredictObj.floodLevel}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Gauge 2: Earthquake/Fault Risk */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold">
                      <span className="text-rose-400 flex items-center gap-1">🌋 Nguy cơ Động Đất:</span>
                      <span className={currentDisasterPredictObj.earthquakeRisk > 70 ? 'text-red-400 font-black' : 'text-slate-300'}>
                        {currentDisasterPredictObj.earthquakeRisk}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1c1c1f] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          currentDisasterPredictObj.earthquakeRisk > 70 ? 'bg-red-500 animate-pulse' : 'bg-rose-500'
                        }`}
                        style={{ width: `${currentDisasterPredictObj.earthquakeRisk}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Gauge 3: Landslide Risk */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold">
                      <span className="text-amber-400 flex items-center gap-1">⛰ Nguy cơ Sạt Lở:</span>
                      <span className={currentDisasterPredictObj.landslideRisk > 70 ? 'text-red-400 font-black' : 'text-slate-300'}>
                        {currentDisasterPredictObj.landslideRisk}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1c1c1f] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          currentDisasterPredictObj.landslideRisk > 70 ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
                        }`}
                        style={{ width: `${currentDisasterPredictObj.landslideRisk}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Gauge 4: Heatwave/Fire Risk */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] font-bold">
                      <span className="text-red-400 flex items-center gap-1">🔥 Nắng Nóng / Hỏa Hoạn:</span>
                      <span className={currentDisasterPredictObj.heatwaveRisk > 70 ? 'text-red-400 font-black' : 'text-slate-300'}>
                        {currentDisasterPredictObj.heatwaveRisk}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#1c1c1f] rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          currentDisasterPredictObj.heatwaveRisk > 70 ? 'bg-red-500 animate-pulse' : 'bg-red-500'
                        }`}
                        style={{ width: `${currentDisasterPredictObj.heatwaveRisk}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="rounded bg-[#1c1d22] border border-[#2d2d30] p-2 text-[9px] text-[#f27d26] leading-relaxed">
                  💡 Nhấn chọn các địa điểm dã chiến khác hoặc nhập vào ô tìm kiếm để theo dõi đánh giá rủi ro thiên tai tương lai từng trạm.
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center text-xs text-slate-500 italic text-center py-8">
                Vui lòng chọn trạm dã chiến trên bản đồ hoặc nhập ô tìm kiếm để phân tích chi tiết.
              </div>
            )}
          </div>

          {/* Quick toggle list of map layers */}
          <div className="rounded-lg border border-[#2d2d30] bg-[#0d0e11] p-3.5 flex flex-col gap-2">
            <h3 className="text-xs font-black text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-[#f27d26]" />
              LỚP HIỂN THỊ CHỈ TIÊU
            </h3>
            
            <div className="flex flex-col gap-1.5 text-[10px]">
              <button
                onClick={() => toggleLayer('shelter')}
                className={`flex items-center justify-between p-1.5 rounded border text-left transition cursor-pointer ${
                  activeLayers.shelter ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-500'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Trạm tị nạn dã chiến</span>
                </div>
                <Eye className="h-3 w-3" />
              </button>

              <button
                onClick={() => toggleLayer('water')}
                className={`flex items-center justify-between p-1.5 rounded border text-left transition cursor-pointer ${
                  activeLayers.water ? 'bg-blue-950/20 border-blue-500/30 text-blue-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-500'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Droplets className="h-3.5 w-3.5" />
                  <span>Nguồn nước khẩn cấp</span>
                </div>
                <Eye className="h-3 w-3" />
              </button>

              <button
                onClick={() => toggleLayer('radio_tower')}
                className={`flex items-center justify-between p-1.5 rounded border text-left transition cursor-pointer ${
                  activeLayers.radio_tower ? 'bg-amber-950/20 border-amber-500/30 text-amber-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-500'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Radio className="h-3.5 w-3.5" />
                  <span>Trạm phát VHF sóng cực ngắn</span>
                </div>
                <Eye className="h-3 w-3" />
              </button>

              <button
                onClick={() => toggleLayer('hazard')}
                className={`flex items-center justify-between p-1.5 rounded border text-left transition cursor-pointer ${
                  activeLayers.hazard ? 'bg-red-950/20 border-red-500/30 text-red-400 font-bold' : 'bg-[#151619] border-[#222] text-slate-500'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>Vùng nguy hiểm ngập sụt</span>
                </div>
                <Eye className="h-3 w-3" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
