import SantaHat from './SantaHat';
import { isChristmas } from '../lib/season';

// The Badge from his master brand kit (02 Logos / No Role Line / Badge (pill)).
// The brand sheet calls it "a recurring seal". It marks things he has chosen,
// not things he has made, so it appears only on The Edit and as the sign-off at
// the end of a piece. Do not swap in any other WS mark: this path is the one.
// Drawn in currentColor so it follows Ink and Bone.

const BADGE = "M1100 840 H1500 A330 330 0 0 1 1830 1170 V1170 A330 330 0 0 1 1500 1500 H1100 A330 330 0 0 1 770 1170 V1170 A330 330 0 0 1 1100 840 Z M1258.49 1237.79 L1149.04 976.70 L1040.71 1237.79 L956.34 996.14 L862.95 996.14 L1026.30 1406.70 L1149.04 1151.16 L1271.25 1406.70 L1435.12 996.14 L1341.82 996.14 L1258.49 1237.79 Z M1488.97 1247.17 L1429.12 1289.41 Q1442.60 1318.10 1466.61 1342.75 Q1490.71 1367.40 1523.24 1381.79 Q1555.78 1396.18 1593.35 1396.18 Q1621.49 1396.18 1646.96 1387.66 Q1672.53 1379.13 1693.06 1363.01 Q1713.59 1346.88 1725.32 1323.41 Q1737.05 1299.95 1737.05 1270.08 Q1737.05 1243.68 1728.53 1223.43 Q1720.01 1203.18 1705.07 1188.24 Q1690.13 1173.30 1671.62 1162.76 Q1653.20 1152.13 1633.22 1145.07 Q1602.15 1134.53 1581.62 1124.27 Q1561.09 1114.00 1551.10 1102.64 Q1541.11 1091.18 1541.11 1075.88 Q1541.11 1060.67 1553.39 1049.21 Q1565.77 1037.76 1590.42 1037.76 Q1609.21 1037.76 1623.87 1045.09 Q1638.53 1052.42 1649.90 1064.52 Q1661.35 1076.52 1669.60 1091.18 L1735.31 1054.80 Q1724.77 1033.08 1705.71 1012.83 Q1686.65 992.57 1658.15 979.38 Q1629.74 966.18 1590.42 966.18 Q1552.30 966.18 1521.50 980.02 Q1490.71 993.77 1472.84 1019.34 Q1454.97 1044.81 1454.97 1080.00 Q1454.97 1109.33 1466.06 1130.13 Q1477.24 1150.94 1494.19 1165.33 Q1511.24 1179.71 1530.30 1188.79 Q1549.36 1197.86 1564.03 1203.18 Q1591.61 1213.71 1610.67 1222.88 Q1629.74 1231.95 1639.36 1243.68 Q1649.07 1255.41 1649.07 1274.75 Q1649.07 1297.02 1633.22 1309.94 Q1617.36 1322.86 1592.16 1322.86 Q1570.44 1322.86 1551.65 1313.52 Q1532.96 1304.08 1517.38 1287.12 Q1501.89 1270.08 1488.97 1247.17 Z";

export default function Seal({ className = '', size = 44, title = 'Wongani Siwande' }: { className?: string; size?: number; title?: string }) {
  return (
    <svg
      viewBox="770 840 1060 660"
      width={size}
      height={size * (660 / 1060)}
      role="img"
      aria-label={title}
      className={className}
      style={{ overflow: 'visible' }}
    >
      <path d={BADGE} fill="currentColor" fillRule="evenodd" />
      {isChristmas() && <SantaHat transform="translate(700 730) rotate(-24) scale(4)" />}
    </svg>
  );
}
