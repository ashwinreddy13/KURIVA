// KURIVA Prototype 1 — Single Canonical Design & Demonstration Content Library
// Zero real retailer names, zero copyrighted logos, zero real user data.

export const BRAND = {
  name: 'KURIVA',
  tagline: 'Discover · Explore · Connect',
  projectName: 'KURIVA — Prototype 1 — Discovery & Affiliate Links',
  intro:
    'Discover trusted creator picks, inspiring ideas and verified partners across every category you care about.',
} as const;

export const OFFICIAL_COLORS = {
  indigo: '#3A2FD0',
  coral: '#FF6B4A',
  navy: '#14122B',
  coolWhite: '#F8F8FC',
} as const;

export type CategoryName = 'Fashion' | 'Travel' | 'Food' | 'Lifestyle' | 'Technology';

// Exact vector path geometry from KURIVA/KURIVA_Prototype_Assets (logo.svg & logo-mark.svg)
export const OFFICIAL_LOGO = {
  full: {
    vb: '0 0 1320 350',
    w: 1320,
    h: 350,
    artwork:
      'M 58.844 59.339 C 48.049 63.357, 38.839 72.003, 33.640 83 L 30.568 89.500 30.034 123.500 C 29.740 142.200, 29.627 168.892, 29.783 182.815 L 30.066 208.130 36.749 202.879 C 40.424 199.991, 44.796 196.372, 46.465 194.838 C 48.134 193.303, 52.425 189.524, 56 186.440 C 59.575 183.356, 63.625 179.822, 65 178.587 C 68.689 175.273, 94.359 153.321, 101.630 147.263 C 106.544 143.169, 108.161 141.115, 109.038 137.858 C 109.768 135.147, 110.032 125.801, 109.794 111.096 C 109.469 91.041, 109.194 87.920, 107.345 83.343 C 104.084 75.266, 97.688 67.885, 89.656 62.929 C 82.622 58.588, 82.408 58.530, 72.517 58.256 C 65.889 58.072, 61.263 58.438, 58.844 59.339 M 201.500 99.451 C 198.200 100.142, 194.327 101.187, 192.893 101.774 C 189.380 103.213, 180.909 108.875, 173 115.071 C 166.385 120.253, 154.437 129.478, 148.481 134 C 143.467 137.807, 134.463 145.029, 114.196 161.500 C 104.045 169.750, 94.316 177.625, 92.576 179 C 74.787 193.062, 47.596 216.851, 43.871 221.609 C 38.501 228.470, 33.043 238.992, 30.516 247.356 C 29.129 251.948, 28.858 255.400, 29.260 263.356 C 29.823 274.488, 31.463 280.145, 36.117 287.001 C 40.498 293.457, 45.916 297.037, 52.262 297.668 C 56.713 298.112, 58.286 297.762, 62.727 295.345 C 65.602 293.780, 75.992 285.075, 85.817 276 C 103.238 259.909, 110.080 253.852, 127.052 239.500 C 131.605 235.650, 139.711 228.675, 145.067 224 C 150.422 219.325, 158.085 212.800, 162.097 209.500 C 166.108 206.200, 171.889 201.248, 174.945 198.496 C 181.884 192.245, 202.964 174.363, 207.413 170.954 C 209.240 169.553, 211.412 167.753, 212.239 166.954 C 213.066 166.154, 217.738 162.125, 222.622 158 C 241.174 142.328, 244 138.012, 244 125.349 C 244 119.155, 242.645 115.537, 238 109.334 C 235.298 105.725, 228.226 101.831, 220.864 99.898 C 212.661 97.744, 209.957 97.682, 201.500 99.451 M 768 107 L 744.500 107.500 744.500 179.667 C 744.500 219.358, 744.797 252.130, 745.159 252.492 C 745.970 253.303, 778.789 253.544, 779.588 252.745 C 779.905 252.429, 780.190 235.469, 780.223 215.057 C 780.256 194.644, 780.557 177.779, 780.892 177.577 C 781.226 177.376, 786.835 183.908, 793.355 192.091 C 807.105 209.348, 819.395 224.157, 829.419 235.544 C 833.313 239.969, 837.609 245.070, 838.965 246.880 C 843.371 252.763, 845.041 253.134, 867.588 253.239 C 878.814 253.291, 888.111 253.093, 888.249 252.798 C 888.387 252.502, 882.207 245.115, 874.516 236.381 C 856.171 215.548, 854.676 213.887, 846.823 205.610 C 843.151 201.740, 840.328 198.278, 840.551 197.918 C 840.773 197.558, 842.855 196.959, 845.176 196.588 C 852.361 195.439, 862.046 190.114, 868.272 183.888 C 879.540 172.620, 883.835 158.030, 880.386 142.739 C 878.204 133.067, 876.055 129.114, 869.235 122.235 C 857.273 110.168, 846.441 107.189, 813 106.770 C 801.175 106.621, 780.925 106.725, 768 107 M 400.599 107.840 C 400.180 108.517, 399.774 193.828, 399.959 242.274 L 400 253.048 416.750 252.774 L 433.500 252.500 433.765 222.688 L 434.030 192.875 452.029 209.688 C 486.622 242, 494.522 249.192, 497.500 251.086 C 500.225 252.817, 502.589 252.993, 523.250 252.996 C 535.763 252.998, 546.002 252.662, 546.005 252.250 C 546.013 251.061, 496.265 204.183, 475.229 185.557 C 469.053 180.088, 464 175.353, 464 175.035 C 464 174.716, 467.451 171.540, 471.670 167.978 C 475.888 164.415, 482.799 158.575, 487.028 155 C 495.116 148.163, 524.025 122.659, 530 117.089 C 531.925 115.295, 534.962 112.687, 536.750 111.295 C 538.538 109.902, 540 108.366, 540 107.881 C 540 107.397, 529.791 107, 517.314 107 L 494.629 107 489.564 111.204 C 483.202 116.485, 469.308 128.954, 452.479 144.484 C 445.318 151.093, 438.272 157.551, 436.823 158.836 L 434.187 161.173 434.319 135.336 C 434.392 121.126, 434.098 108.938, 433.667 108.250 C 433.093 107.335, 428.620 107, 417 107 C 408.265 107, 400.884 107.378, 400.599 107.840 M 565.402 108.394 C 565.098 109.187, 565.022 131.811, 565.234 158.668 L 565.619 207.500 568.301 214.898 C 571.854 224.703, 575.945 230.873, 583.370 237.621 C 597.033 250.040, 614.653 255.217, 642 254.848 C 676.417 254.383, 701.918 237.189, 708.947 209.708 C 710.697 202.863, 710.906 198.030, 711.079 160.311 C 711.185 137.315, 711.210 115.902, 711.135 112.726 L 711 106.953 693.750 107.226 L 676.500 107.500 676 154.500 L 675.500 201.500 672.710 207.182 C 669.427 213.868, 664.700 218.309, 657.046 221.899 C 651.912 224.307, 650.490 224.498, 637.894 224.473 L 624.288 224.447 616.768 220.730 C 608.993 216.887, 605.401 213.317, 602.199 206.250 C 600.702 202.945, 600.441 196.860, 600 155 L 599.500 107.500 582.728 107.226 C 568.860 106.999, 565.860 107.201, 565.402 108.394 M 920.500 107.813 C 918.850 108, 917.168 108.474, 916.761 108.866 C 915.537 110.045, 915.783 251.183, 917.012 252.412 C 917.653 253.053, 923.901 253.519, 932.786 253.589 C 944.580 253.682, 947.847 253.406, 949.250 252.197 C 950.886 250.788, 951 246.074, 951 179.814 C 951 123.996, 950.734 108.851, 949.750 108.531 C 948.041 107.975, 924.219 107.390, 920.500 107.813 M 974.519 108.969 C 974 109.808, 976.525 115.736, 990.715 147 C 992.088 150.025, 995.360 156.775, 997.987 162 C 1000.614 167.225, 1006.599 179.825, 1011.288 190 C 1015.976 200.175, 1021.371 211.650, 1023.276 215.500 C 1025.181 219.350, 1029.125 227.675, 1032.040 234 C 1041.579 254.700, 1040.629 253.949, 1057.300 253.978 C 1066.705 253.994, 1070.862 253.606, 1072.974 252.514 C 1075.362 251.278, 1078.965 244.728, 1094.287 213.764 C 1114.039 173.848, 1132 137.055, 1132 136.510 C 1132 136.326, 1134.718 130.433, 1138.040 123.415 C 1141.363 116.396, 1143.852 110.056, 1143.572 109.327 C 1143.176 108.295, 1139.205 108, 1125.718 108 L 1108.374 108 1105.750 110.750 C 1104.306 112.263, 1101.576 116.650, 1099.683 120.500 C 1097.789 124.350, 1092.081 136.050, 1086.997 146.500 C 1063.565 194.668, 1058.466 204.949, 1057.994 204.973 C 1057.716 204.988, 1056.853 203.537, 1056.077 201.750 C 1055.301 199.963, 1053.135 195.125, 1051.263 191 C 1049.391 186.875, 1047.796 182.713, 1047.717 181.750 C 1047.639 180.787, 1047.281 180, 1046.923 180 C 1046.565 180, 1043.674 174.262, 1040.499 167.250 C 1037.324 160.238, 1031.680 148.200, 1027.957 140.500 C 1024.233 132.800, 1019.594 123.055, 1017.648 118.845 C 1015.702 114.635, 1013.085 110.472, 1011.832 109.595 C 1009.962 108.285, 1006.479 108, 992.337 108 C 982.300 108, 974.868 108.404, 974.519 108.969 M 1191.109 110.081 C 1189.549 111.030, 1186.666 115.253, 1183.939 120.584 C 1176.629 134.875, 1158.062 171.027, 1148.288 190 C 1120.101 244.718, 1116.019 253.070, 1117.239 253.536 C 1118.215 253.909, 1155.406 253.476, 1155.529 253.090 C 1155.544 253.040, 1158.681 246.700, 1162.500 239 L 1169.443 225 1204.033 225 L 1238.624 225 1245.037 238.153 C 1248.564 245.388, 1252.033 251.890, 1252.746 252.603 C 1253.711 253.568, 1258.840 253.912, 1272.852 253.952 C 1283.197 253.981, 1291.942 253.725, 1292.284 253.383 C 1292.626 253.040, 1291.341 249.777, 1289.428 246.130 C 1287.515 242.484, 1282.864 233.200, 1279.093 225.500 C 1270.940 208.853, 1248.064 163.812, 1242.016 152.500 C 1239.663 148.100, 1233.972 136.978, 1229.368 127.784 C 1224.149 117.364, 1220.175 110.629, 1218.814 109.901 C 1217.559 109.229, 1211.761 108.682, 1205.175 108.613 C 1196.312 108.520, 1193.128 108.853, 1191.109 110.081 M 780.213 154.502 L 779.926 175 803.925 175 C 825.696 175, 828.436 174.809, 833.421 172.944 C 842.492 169.550, 847.575 161.618, 846.662 152.282 C 846.028 145.802, 843.681 141.716, 838.698 138.419 C 833.263 134.822, 826.527 134.012, 802 134.007 L 780.500 134.003 780.213 154.502 M 1199.172 166.199 C 1196.313 172.414, 1193.540 178.175, 1193.009 179 C 1192.478 179.825, 1190.039 184.438, 1187.589 189.250 L 1183.135 198 1204.151 198 C 1215.710 198, 1225.017 197.655, 1224.833 197.233 C 1224.650 196.812, 1221.509 190.399, 1217.854 182.983 C 1214.199 175.567, 1209.670 166.214, 1207.789 162.199 L 1204.369 154.898 1199.172 166.199 M 207.517 196.187 C 204.463 197.349, 199.288 201.188, 189.842 209.300 C 186.904 211.823, 179.457 218.193, 173.293 223.456 C 164.005 231.385, 161.974 233.623, 161.430 236.524 C 161.068 238.449, 161.001 240.897, 161.280 241.964 C 161.559 243.031, 161.273 244.138, 160.644 244.423 C 160.015 244.708, 160.251 244.842, 161.168 244.721 C 162.086 244.599, 168.161 249.068, 174.668 254.651 C 187.676 265.810, 214.624 288.492, 221.418 294 C 223.793 295.925, 229.088 300.274, 233.185 303.665 C 252.072 319.295, 268.410 322.663, 285.025 314.351 C 293.048 310.337, 299.644 303.559, 303.539 295.326 C 307.022 287.964, 307.652 281.095, 305.586 273.029 C 302.963 262.791, 299.163 258.508, 274.515 238 C 269.656 233.958, 249.646 217.053, 240.188 209 C 236.635 205.975, 231.278 201.719, 228.284 199.542 C 223.529 196.084, 222.062 195.551, 216.671 195.319 C 213.277 195.172, 209.158 195.563, 207.517 196.187',
    dot: 'M 288 33.764 C 276.969 34.594, 266.439 39.790, 258.021 48.557 C 250.952 55.919, 247.571 62.631, 245.835 72.755 C 243.400 86.959, 247.841 100.841, 258.104 111.104 C 267.036 120.036, 278.621 125.011, 290.432 124.988 C 313.971 124.942, 333.501 107.384, 336.128 83.904 C 337.240 73.963, 336.166 67.653, 331.913 59.141 C 324.093 43.493, 305.038 32.481, 288 33.764',
  },
  mark: {
    vb: '0 0 345 325',
    w: 345,
    h: 325,
    artwork:
      'M 48.844 44.339 C 38.049 48.357, 28.839 57.003, 23.640 68 L 20.568 74.500 20.034 108.500 C 19.740 127.200, 19.627 153.892, 19.783 167.815 L 20.066 193.130 26.749 187.879 C 30.424 184.991, 34.796 181.372, 36.465 179.838 C 38.134 178.303, 42.425 174.524, 46 171.440 C 49.575 168.356, 53.625 164.822, 55 163.587 C 58.689 160.273, 84.359 138.321, 91.630 132.263 C 96.544 128.169, 98.161 126.115, 99.038 122.858 C 99.768 120.147, 100.032 110.801, 99.794 96.096 C 99.469 76.041, 99.194 72.920, 97.345 68.343 C 94.084 60.266, 87.688 52.885, 79.656 47.929 C 72.622 43.588, 72.408 43.530, 62.517 43.256 C 55.889 43.072, 51.263 43.438, 48.844 44.339 M 191.500 84.451 C 188.200 85.142, 184.327 86.187, 182.893 86.774 C 179.380 88.213, 170.909 93.875, 163 100.071 C 156.385 105.253, 144.437 114.478, 138.481 119 C 133.467 122.807, 124.463 130.029, 104.196 146.500 C 94.045 154.750, 84.316 162.625, 82.576 164 C 64.787 178.062, 37.596 201.851, 33.871 206.609 C 28.501 213.470, 23.043 223.992, 20.516 232.356 C 19.129 236.948, 18.858 240.400, 19.260 248.356 C 19.823 259.488, 21.463 265.145, 26.117 272.001 C 30.498 278.457, 35.916 282.037, 42.262 282.668 C 46.713 283.112, 48.286 282.762, 52.727 280.345 C 55.602 278.780, 65.992 270.075, 75.817 261 C 93.238 244.909, 100.080 238.852, 117.052 224.500 C 121.605 220.650, 129.711 213.675, 135.067 209 C 140.422 204.325, 148.085 197.800, 152.097 194.500 C 156.108 191.200, 161.889 186.248, 164.945 183.496 C 171.884 177.245, 192.964 159.363, 197.413 155.954 C 199.240 154.553, 201.412 152.753, 202.239 151.954 C 203.066 151.154, 207.738 147.125, 212.622 143 C 231.174 127.328, 234 123.012, 234 110.349 C 234 104.155, 232.645 100.537, 228 94.334 C 225.298 90.725, 218.226 86.831, 210.864 84.898 C 202.661 82.744, 199.957 82.682, 191.500 84.451 M 197.517 181.187 C 194.463 182.349, 189.288 186.188, 179.842 194.300 C 176.904 196.823, 169.457 203.193, 163.293 208.456 C 154.005 216.385, 151.974 218.623, 151.430 221.524 C 151.068 223.449, 151.001 225.897, 151.280 226.964 C 151.559 228.031, 151.273 229.138, 150.644 229.423 C 150.015 229.708, 150.251 229.842, 151.168 229.721 C 152.086 229.599, 158.161 234.068, 164.668 239.651 C 177.676 250.810, 204.624 273.492, 211.418 279 C 213.793 280.925, 219.088 285.274, 223.185 288.665 C 242.072 304.295, 258.410 307.663, 275.025 299.351 C 283.048 295.337, 289.644 288.559, 293.539 280.326 C 297.022 272.964, 297.652 266.095, 295.586 258.029 C 292.963 247.791, 289.163 243.508, 264.515 223 C 259.656 218.958, 239.646 202.053, 230.188 194 C 226.635 190.975, 221.278 186.719, 218.284 184.542 C 213.529 181.084, 212.062 180.551, 206.671 180.319 C 203.277 180.172, 199.158 180.563, 197.517 181.187',
    dot: 'M 278 18.764 C 266.969 19.594, 256.439 24.790, 248.021 33.557 C 240.952 40.919, 237.571 47.631, 235.835 57.755 C 233.400 71.959, 237.841 85.841, 248.104 96.104 C 257.036 105.036, 268.621 110.011, 280.432 109.988 C 303.971 109.942, 323.501 92.384, 326.128 68.904 C 327.240 58.963, 326.166 52.653, 321.913 44.141 C 314.093 28.493, 295.038 17.481, 278 18.764',
  },
} as const;

export function buildLogoSvg(variant: 'full' | 'mark', artworkHex: string, dotHex: string, width: number): string {
  const src = OFFICIAL_LOGO[variant];
  const height = Math.round((width * src.h) / src.w);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${src.vb}" fill="none"><g fill="${artworkHex}"><path d="${src.artwork}" fill-rule="evenodd"/></g><g fill="${dotHex}"><path d="${src.dot}" fill-rule="evenodd"/></g></svg>`;
}

export const ICONS: Record<string, string> = {
  home: '<path d="M3.5 10.5 12 3.5l8.5 7M5.5 9.5V20h13V9.5M9.5 20v-5.5h5V20"/>',
  reels: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z" fill="currentColor" stroke="none"/><path d="M7.5 4.5 9.5 8M13.5 4.5 15.5 8"/>',
  create: '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><path d="M12 8v8M8 12h8"/>',
  explore: '<circle cx="12" cy="12" r="8.5"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  profile: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.8c.9-3.2 3.6-4.8 7-4.8s6.1 1.6 7 4.8"/>',
  bell: '<path d="M18 15.5H6l1.3-2.2V10a4.7 4.7 0 0 1 9.4 0v3.3z"/><path d="M10.2 18.2a2 2 0 0 0 3.6 0"/>',
  search: '<circle cx="11" cy="11" r="6.8"/><path d="M20 20l-4-4"/>',
  sliders: '<path d="M4 7h8.5M17.5 7H20M4 17h1.5M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="8.5" cy="17" r="2.2"/>',
  heart: '<path d="M12 20S4.2 15.2 4.2 9.3A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.8 2.3C19.8 15.2 12 20 12 20z"/>',
  heartFilled: '<path d="M12 20S4.2 15.2 4.2 9.3A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.8 2.3C19.8 15.2 12 20 12 20z" fill="currentColor" stroke="none"/>',
  comment: '<path d="M19.8 11.5a7.3 7.3 0 0 1-10.7 6.4L4.5 19.3l1.3-3.9a7.3 7.3 0 1 1 14-3.9z"/>',
  share: '<path d="M12 14.5V4.5M8.2 8.2 12 4.5l3.8 3.7M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/>',
  bookmark: '<path d="M6 4.5h12a1 1 0 0 1 1 1V20.5l-7-4-7 4V5.5a1 1 0 0 1 1-1z"/>',
  bookmarkFilled: '<path d="M6 4.5h12a1 1 0 0 1 1 1V20.5l-7-4-7 4V5.5a1 1 0 0 1 1-1z" fill="currentColor" stroke="none"/>',
  shieldCheck: '<path d="M12 3.2 5 5.8v5.4c0 4.3 2.8 7.4 7 9.6 4.2-2.2 7-5.3 7-9.6V5.8z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.5v.5"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  more: '<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  flag: '<path d="M5 20.5V4.5h9l-1.2 3.4L14 11.2H5"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bag: '<path d="M5.5 8h13l1 12h-15zM8.5 8a3.5 3.5 0 0 1 7 0"/>',
  sparkle: '<path d="M12 3.5 13.8 9l5.5 1.8-5.5 1.8L12 18l-1.8-5.4L4.7 10.8 10.2 9z"/><path d="M19 3v3M17.5 4.5h3"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m4 17 5-4.5 3.5 3 2.5-2 5 4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M4.9 6.5l1.6 1.1M17.5 16.4l1.6 1.1M3.5 12h2M18.5 12h2M4.9 17.5l1.6-1.1M17.5 7.6l1.6-1.1"/>',
};

export function iconSvg(name: keyof typeof ICONS, hex: string, size = 20): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${hex}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" color="${hex}">${ICONS[name]}</svg>`;
}

export const COLOR_PALETTE = {
  'brand/indigo': { light: '#3A2FD0', dark: '#3A2FD0', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/coral': { light: '#FF6B4A', dark: '#FF6B4A', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/navy': { light: '#14122B', dark: '#14122B', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/coolWhite': { light: '#F8F8FC', dark: '#F8F8FC', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'bg/canvas': { light: '#F8F8FC', dark: '#0D0B1D', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/surface': { light: '#FFFFFF', dark: '#14122B', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/muted': { light: '#EFEFF7', dark: '#1E1B3D', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/indigoSoft': { light: '#ECEAFF', dark: '#241E66', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/coralSoft': { light: '#FFF0EC', dark: '#3D201B', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/successSoft': { light: '#E7F6EF', dark: '#113428', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'text/primary': { light: '#14122B', dark: '#F8F8FC', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/secondary': { light: '#52506E', dark: '#BCB9D8', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/tertiary': { light: '#7E7B99', dark: '#8A87AA', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/onPrimary': { light: '#FFFFFF', dark: '#FFFFFF', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/indigo': { light: '#3A2FD0', dark: '#A69FFF', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/coral': { light: '#D84727', dark: '#FF9880', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/success': { light: '#137A55', dark: '#5EE0AF', scopes: ['TEXT_FILL'] as VariableScope[] },
  'border/subtle': { light: '#E4E3F0', dark: '#2B274F', scopes: ['STROKE_COLOR'] as VariableScope[] },
  'border/strong': { light: '#CECCE0', dark: '#3E396E', scopes: ['STROKE_COLOR'] as VariableScope[] },
  'primary/default': { light: '#3A2FD0', dark: '#5A50EE', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'primary/pressed': { light: '#2D24A8', dark: '#483FD2', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'primary/disabled': { light: '#BEBAE8', dark: '#322C6B', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'accent/default': { light: '#FF6B4A', dark: '#FF7D60', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
};

export const SPACING_TOKENS: Record<string, { value: number; scopes: VariableScope[] }> = {
  'space/0.5': { value: 4, scopes: ['GAP'] },
  'space/1': { value: 8, scopes: ['GAP'] },
  'space/2': { value: 16, scopes: ['GAP'] },
  'space/3': { value: 24, scopes: ['GAP'] },
  'space/4': { value: 32, scopes: ['GAP'] },
  'space/6': { value: 48, scopes: ['GAP'] },
  'radius/sm': { value: 8, scopes: ['CORNER_RADIUS'] },
  'radius/md': { value: 12, scopes: ['CORNER_RADIUS'] },
  'radius/lg': { value: 16, scopes: ['CORNER_RADIUS'] },
  'radius/xl': { value: 20, scopes: ['CORNER_RADIUS'] },
  'radius/full': { value: 999, scopes: ['CORNER_RADIUS'] },
};

export interface CategoryItem {
  id: string;
  name: CategoryName;
  count: string;
  selectedDefault: boolean;
  gradFrom: string;
  gradTo: string;
  accent: string;
}

export const CATEGORIES_5: CategoryItem[] = [
  { id: 'fashion', name: 'Fashion', count: '8 posts · 4 items', selectedDefault: true, gradFrom: '#3A2FD0', gradTo: '#6C63FF', accent: '#FF6B4A' },
  { id: 'travel', name: 'Travel', count: '8 posts · 4 items', selectedDefault: true, gradFrom: '#14122B', gradTo: '#3A2FD0', accent: '#FF6B4A' },
  { id: 'food', name: 'Food', count: '8 posts · 4 items', selectedDefault: false, gradFrom: '#FF6B4A', gradTo: '#FF9E87', accent: '#14122B' },
  { id: 'lifestyle', name: 'Lifestyle', count: '8 posts · 4 items', selectedDefault: true, gradFrom: '#4B3FE0', gradTo: '#A19BFF', accent: '#FF6B4A' },
  { id: 'technology', name: 'Technology', count: '8 posts · 4 items', selectedDefault: false, gradFrom: '#1C1842', gradTo: '#4B3FE0', accent: '#F8F8FC' },
];

// =============================================================================
// 6 INVENTED PARTNERS (Partner A – Partner F, .example domains)
// =============================================================================
export interface DemoPartner {
  id: string;
  slot: 'Partner A' | 'Partner B' | 'Partner C' | 'Partner D' | 'Partner E' | 'Partner F';
  name: string;
  monogram: string;
  domain: string;
  primaryCategory: CategoryName;
  demoBadge: 'Demo partner (prototype)';
  description: string;
}

export const DEMO_PARTNERS: DemoPartner[] = [
  {
    id: 'partner-a',
    slot: 'Partner A',
    name: 'Atelier Veda',
    monogram: 'AV',
    domain: 'atelierveda.example',
    primaryCategory: 'Fashion',
    demoBadge: 'Demo partner (prototype)',
    description: 'Small-batch linen tailoring and thoughtful wardrobe staples.',
  },
  {
    id: 'partner-b',
    slot: 'Partner B',
    name: 'Ridge & Canopy',
    monogram: 'RC',
    domain: 'ridgecanopy.example',
    primaryCategory: 'Travel',
    demoBadge: 'Demo partner (prototype)',
    description: 'Eco-friendly cabin stays and modular travel packs.',
  },
  {
    id: 'partner-c',
    slot: 'Partner C',
    name: 'Roast & Hearth',
    monogram: 'RH',
    domain: 'roasthearth.example',
    primaryCategory: 'Food',
    demoBadge: 'Demo partner (prototype)',
    description: 'Single-origin coffee brewers, stoneware and pantry staples.',
  },
  {
    id: 'partner-d',
    slot: 'Partner D',
    name: 'Loom & Light',
    monogram: 'LL',
    domain: 'loomlight.example',
    primaryCategory: 'Lifestyle',
    demoBadge: 'Demo partner (prototype)',
    description: 'Warm home lighting, handwoven textiles and table objects.',
  },
  {
    id: 'partner-e',
    slot: 'Partner E',
    name: 'Northline Audio',
    monogram: 'NA',
    domain: 'northlineaudio.example',
    primaryCategory: 'Technology',
    demoBadge: 'Demo partner (prototype)',
    description: 'Minimal audio gear, keyboards and desk charging essentials.',
  },
  {
    id: 'partner-f',
    slot: 'Partner F',
    name: 'Kora Goods',
    monogram: 'KG',
    domain: 'koragoods.example',
    primaryCategory: 'Fashion',
    demoBadge: 'Demo partner (prototype)',
    description: 'Heavyweight canvas carry goods, knitwear and everyday bags.',
  },
];

// =============================================================================
// 10 FICTIONAL CREATORS (2 per category; reuses all creators on Profile)
// =============================================================================
export interface DemoCreator {
  id: string;
  name: string;
  username: string;
  initials: string;
  category: CategoryName;
  bio: string;
  gradFrom: string;
  gradTo: string;
}

export const DEMO_CREATORS: DemoCreator[] = [
  // Fashion (2)
  {
    id: 'elena',
    name: 'Elena Vance',
    username: '@elenastyles',
    initials: 'EV',
    category: 'Fashion',
    bio: 'Breathable tailoring, natural fibres and capsule wardrobe notes.',
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
  },
  {
    id: 'rahul',
    name: 'Rahul Verma',
    username: '@rahulwears',
    initials: 'RV',
    category: 'Fashion',
    bio: 'Everyday menswear proportions, layering and textile care.',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  },
  // Travel (2)
  {
    id: 'kabir',
    name: 'Kabir Sen',
    username: '@kabirwanders',
    initials: 'KS',
    category: 'Travel',
    bio: 'Slow hill-station itineraries, early hikes and carry-on packing.',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  },
  {
    id: 'tara',
    name: 'Tara Menon',
    username: '@taratrails',
    initials: 'TM',
    category: 'Travel',
    bio: 'Weekend train routes, coastal stays and light travel kits.',
    gradFrom: '#2C249E',
    gradTo: '#6C63FF',
  },
  // Food (2)
  {
    id: 'devika',
    name: 'Devika Iyer',
    username: '@devika.bakes',
    initials: 'DI',
    category: 'Food',
    bio: 'Home baking experiments, skillet dinners and pantry favourites.',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
  },
  {
    id: 'rohan',
    name: 'Rohan Kulkarni',
    username: '@rohanbrews',
    initials: 'RK',
    category: 'Food',
    bio: 'Manual pour-over recipes, local roasters and ceramic tableware.',
    gradFrom: '#D84727',
    gradTo: '#FF8A6B',
  },
  // Lifestyle (2)
  {
    id: 'maya',
    name: 'Maya Kapoor',
    username: '@mayamakes.space',
    initials: 'MK',
    category: 'Lifestyle',
    bio: 'Finding calm corners, warm lighting and objects that last.',
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
  },
  {
    id: 'nisha',
    name: 'Nisha Rao',
    username: '@nisha.slowliving',
    initials: 'NR',
    category: 'Lifestyle',
    bio: 'Evening routines, desk organization and tactile home textures.',
    gradFrom: '#5B52F0',
    gradTo: '#B8B3FF',
  },
  // Technology (2)
  {
    id: 'arjun',
    name: 'Arjun Mehta',
    username: '@arjun.tech',
    initials: 'AM',
    category: 'Technology',
    bio: 'Honest everyday audio and commuter tech tested for weeks.',
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
  },
  {
    id: 'sana',
    name: 'Sana Qureshi',
    username: '@sana.setups',
    initials: 'SQ',
    category: 'Technology',
    bio: 'Compact desk setups, low-clutter cabling and portable keyboards.',
    gradFrom: '#14122B',
    gradTo: '#5A50EE',
  },
];

// =============================================================================
// 20 FICTIONAL PRODUCTS (4 per category; preserves all 5 existing products!)
// =============================================================================
export interface DemoProduct {
  id: string;
  title: string;
  category: CategoryName;
  price: string;
  partnerId: string;
  description: string;
  imagePlaceholder: string;
  gradFrom: string;
  gradTo: string;
}

export const DEMO_PRODUCTS: DemoProduct[] = [
  // Fashion (4)
  {
    id: 'linen-trench',
    title: 'Washed Linen Trench Coat',
    category: 'Fashion',
    price: '₹4,850',
    partnerId: 'partner-a',
    description: 'Relaxed-fit washed linen coat tailored in small batches for breathable everyday layering.',
    imagePlaceholder: 'Neutral Studio Photo · Washed Linen Trench Coat',
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
  },
  {
    id: 'canvas-tote',
    title: 'Structured Canvas Tote',
    category: 'Fashion',
    price: '₹2,190',
    partnerId: 'partner-f',
    description: 'Heavyweight 16oz organic canvas carryall with reinforced base and internal pocket.',
    imagePlaceholder: 'Neutral Studio Photo · Structured Canvas Tote',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
  },
  {
    id: 'pleated-trousers',
    title: 'Pleated Cotton Trousers',
    category: 'Fashion',
    price: '₹3,190',
    partnerId: 'partner-a',
    description: 'Wide-leg breathable cotton twill trousers with crisp front pleats.',
    imagePlaceholder: 'Neutral Studio Photo · Pleated Cotton Trousers',
    gradFrom: '#2E25AB',
    gradTo: '#847BFF',
  },
  {
    id: 'merino-crewneck',
    title: 'Merino Everyday Crewneck',
    category: 'Fashion',
    price: '₹3,450',
    partnerId: 'partner-f',
    description: 'Fine-gauge lightweight knit designed for easy three-season layering.',
    imagePlaceholder: 'Neutral Studio Photo · Merino Everyday Crewneck',
    gradFrom: '#14122B',
    gradTo: '#5B52F0',
  },
  // Travel (4)
  {
    id: 'munnar-cabin',
    title: 'Munnar Cedar Cabin Stay (2N)',
    category: 'Travel',
    price: '₹12,400',
    partnerId: 'partner-b',
    description: 'Two-night ridge cabin escape overlooking tea terraces with breakfast included.',
    imagePlaceholder: 'Neutral Travel Photo · Cedar Cabin Ridge View',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  },
  {
    id: 'weekender-duffel',
    title: 'Packable Weekender Duffel',
    category: 'Travel',
    price: '₹3,890',
    partnerId: 'partner-f',
    description: 'Overhead-friendly 38L water-resistant weekender with padded laptop sleeve.',
    imagePlaceholder: 'Neutral Travel Photo · Packable Weekender Duffel',
    gradFrom: '#2A219E',
    gradTo: '#5B52F0',
  },
  {
    id: 'coorg-trail-stay',
    title: 'Coorg Mist Trail Pass & Stay',
    category: 'Travel',
    price: '₹8,600',
    partnerId: 'partner-b',
    description: 'Guided morning forest walk paired with an overnight courtyard cottage stay.',
    imagePlaceholder: 'Neutral Travel Photo · Coorg Mist Trail',
    gradFrom: '#19145C',
    gradTo: '#4B3FE0',
  },
  {
    id: 'packing-cubes',
    title: 'Merino Compression Packing Cubes',
    category: 'Travel',
    price: '₹1,650',
    partnerId: 'partner-b',
    description: 'Set of three breathable mesh compression cubes for organized carry-ons.',
    imagePlaceholder: 'Neutral Travel Photo · Compression Packing Cubes',
    gradFrom: '#3A2FD0',
    gradTo: '#847BFF',
  },
  // Food (4)
  {
    id: 'pour-over-kit',
    title: 'Single-Origin Pour-Over Kit',
    category: 'Food',
    price: '₹2,299',
    partnerId: 'partner-c',
    description: 'Matte stoneware dripper, glass carafe and 250g Chikmagalur medium roast.',
    imagePlaceholder: 'Neutral Food Photo · Pour-Over Dripper & Carafe',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
  },
  {
    id: 'espresso-cups',
    title: 'Stoneware Espresso Cup Pair',
    category: 'Food',
    price: '₹1,250',
    partnerId: 'partner-c',
    description: 'Hand-glazed speckled stoneware cups sized for double shots and cortados.',
    imagePlaceholder: 'Neutral Food Photo · Stoneware Espresso Cups',
    gradFrom: '#E85333',
    gradTo: '#FFA58D',
  },
  {
    id: 'herb-oil-set',
    title: 'Cold-Pressed Olive & Herb Oil Set',
    category: 'Food',
    price: '₹1,480',
    partnerId: 'partner-c',
    description: 'Two small-batch finishing oils infused with rosemary and roasted garlic.',
    imagePlaceholder: 'Neutral Food Photo · Infused Finishing Oil Bottles',
    gradFrom: '#FF7E61',
    gradTo: '#FFC7B7',
  },
  {
    id: 'cast-iron-skillet',
    title: 'Cast-Iron Skillet Pan (26cm)',
    category: 'Food',
    price: '₹3,290',
    partnerId: 'partner-d',
    description: 'Pre-seasoned everyday skillet for high-heat searing and oven baking.',
    imagePlaceholder: 'Neutral Kitchen Photo · Pre-Seasoned Skillet',
    gradFrom: '#14122B',
    gradTo: '#FF6B4A',
  },
  // Lifestyle (4)
  {
    id: 'arc-lamp',
    title: 'Arc Ceramic Table Lamp',
    category: 'Lifestyle',
    price: '₹4,499',
    partnerId: 'partner-d',
    description: 'Softly curved bedside and desk lamp casting a warm dimmable evening glow.',
    imagePlaceholder: 'Neutral Home Photo · Arc Ceramic Table Lamp',
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
  },
  {
    id: 'cotton-throw',
    title: 'Woven Cotton Throw Blanket',
    category: 'Lifestyle',
    price: '₹2,490',
    partnerId: 'partner-d',
    description: 'Breathable honeycomb-weave throw loomed from unbleached organic cotton.',
    imagePlaceholder: 'Neutral Home Photo · Woven Cotton Throw',
    gradFrom: '#5B52F0',
    gradTo: '#C9C4FF',
  },
  {
    id: 'soy-candle',
    title: 'Cedar & Vetiver Soy Candle',
    category: 'Lifestyle',
    price: '₹980',
    partnerId: 'partner-d',
    description: 'Clean-burning 45-hour soy wax candle in a reusable ceramic vessel.',
    imagePlaceholder: 'Neutral Home Photo · Ceramic Soy Candle',
    gradFrom: '#3A2FD0',
    gradTo: '#A9A1FF',
  },
  {
    id: 'ash-valet-tray',
    title: 'Solid Ash Desk Valet Tray',
    category: 'Lifestyle',
    price: '₹1,390',
    partnerId: 'partner-a',
    description: 'Milled ash wood organizer tray for keys, glasses and daily pocket items.',
    imagePlaceholder: 'Neutral Desk Photo · Solid Ash Valet Tray',
    gradFrom: '#19145C',
    gradTo: '#847BFF',
  },
  // Technology (4)
  {
    id: 'fold-anc',
    title: 'Northline Fold ANC Headphones',
    category: 'Technology',
    price: '₹7,999',
    partnerId: 'partner-e',
    description: 'Balanced sound, calm adaptive noise cancellation and a 40-hour fold-flat battery.',
    imagePlaceholder: 'Neutral Tech Photo · Matte Fold ANC Headphones',
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
  },
  {
    id: 'mag-charging-pad',
    title: 'Magnetic Desk Charging Pad',
    category: 'Technology',
    price: '₹2,499',
    partnerId: 'partner-e',
    description: 'Weighted aluminum 15W wireless charging dock with braided USB-C cable.',
    imagePlaceholder: 'Neutral Tech Photo · Magnetic Charging Pad',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  },
  {
    id: 'travel-keyboard',
    title: 'Compact Mechanical Travel Keyboard',
    category: 'Technology',
    price: '₹5,490',
    partnerId: 'partner-e',
    description: 'Low-profile 65% wireless tactile keyboard built for laptops and tablets.',
    imagePlaceholder: 'Neutral Tech Photo · Compact 65% Keyboard',
    gradFrom: '#241D85',
    gradTo: '#5B52F0',
  },
  {
    id: 'gan-usb-hub',
    title: 'Braided USB-C GaN 65W Hub',
    category: 'Technology',
    price: '₹2,890',
    partnerId: 'partner-e',
    description: 'Dual-port compact GaN charger with integrated 4K HDMI and pass-through USB.',
    imagePlaceholder: 'Neutral Tech Photo · Compact 65W GaN Hub',
    gradFrom: '#14122B',
    gradTo: '#6C63FF',
  },
];

// =============================================================================
// 40 SAMPLE POSTS (8 per category; exactly 8 non-shopping + 32 product-tagged)
// =============================================================================
export interface SamplePost {
  id: string;
  creatorId: string;
  category: CategoryName;
  time: string;
  caption: string;
  likes: string;
  comments: string;
  photoLabel: string;
  gradFrom: string;
  gradTo: string;
  productId?: string; // undefined = non-shopping inspirational/informational post (8 total)
}

export const SAMPLE_POSTS: SamplePost[] = [
  // --- FASHION (8 posts: 1 non-shopping + 7 tagged) ---
  {
    id: 'f-01',
    creatorId: 'elena',
    category: 'Fashion',
    time: '3h',
    caption: 'Relaxed tailoring for humid evenings — breathable washed linen that drapes cleanly over wide-leg trousers. Tagged below.',
    likes: '1,840',
    comments: '64',
    photoLabel: 'Fashion Photo · Washed Linen Trench Look',
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
    productId: 'linen-trench',
  },
  {
    id: 'f-02',
    creatorId: 'rahul',
    category: 'Fashion',
    time: '4h',
    caption: 'Three ways to layer an unbleached overshirt for humid evenings — using pieces already in your wardrobe, zero links.',
    likes: '742',
    comments: '29',
    photoLabel: 'Fashion Editorial · Closet Layering Notes',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  }, // Non-shopping #1
  {
    id: 'f-03',
    creatorId: 'elena',
    category: 'Fashion',
    time: '9h',
    caption: 'Heavyweight 16oz canvas that stands upright on studio floors and fits a 14-inch laptop cleanly.',
    likes: '980',
    comments: '31',
    photoLabel: 'Fashion Photo · Structured Canvas Tote',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
    productId: 'canvas-tote',
  },
  {
    id: 'f-04',
    creatorId: 'rahul',
    category: 'Fashion',
    time: '1d',
    caption: 'Crisp pleats in breathable cotton twill — works with loafers at work or sneakers on Sunday.',
    likes: '615',
    comments: '18',
    photoLabel: 'Fashion Photo · Pleated Cotton Trousers',
    gradFrom: '#2E25AB',
    gradTo: '#847BFF',
    productId: 'pleated-trousers',
  },
  {
    id: 'f-05',
    creatorId: 'elena',
    category: 'Fashion',
    time: '1d',
    caption: 'Light enough for AC offices, warm enough for late flights. My most-worn knit this month.',
    likes: '890',
    comments: '24',
    photoLabel: 'Fashion Photo · Merino Everyday Crewneck',
    gradFrom: '#14122B',
    gradTo: '#5B52F0',
    productId: 'merino-crewneck',
  },
  {
    id: 'f-06',
    creatorId: 'rahul',
    category: 'Fashion',
    time: '2d',
    caption: 'Paired the washed linen trench over a plain tee for monsoon errands — zero stiffness even after packing.',
    likes: '540',
    comments: '14',
    photoLabel: 'Fashion Photo · Rainy Day Trench Styling',
    gradFrom: '#3A2FD0',
    gradTo: '#847BFF',
    productId: 'linen-trench',
  },
  {
    id: 'f-07',
    creatorId: 'elena',
    category: 'Fashion',
    time: '3d',
    caption: 'Market morning carryall test: groceries, sketchbook and water bottle with room left over.',
    likes: '710',
    comments: '22',
    photoLabel: 'Fashion Photo · Market Morning Tote',
    gradFrom: '#FF6B4A',
    gradTo: '#FFA58D',
    productId: 'canvas-tote',
  },
  {
    id: 'f-08',
    creatorId: 'rahul',
    category: 'Fashion',
    time: '4d',
    caption: 'Neutral capsule outfit check with wide cotton trousers and a light merino knit.',
    likes: '684',
    comments: '19',
    photoLabel: 'Fashion Photo · Neutral Trouser Fit',
    gradFrom: '#241D85',
    gradTo: '#6C63FF',
    productId: 'pleated-trousers',
  },

  // --- TRAVEL (8 posts: 2 non-shopping + 6 tagged) ---
  {
    id: 't-01',
    creatorId: 'kabir',
    category: 'Travel',
    time: '5h',
    caption: '6:15 AM mist rolling over the tea terraces in Munnar before the trails wake up. Save this viewpoint for your next trip.',
    likes: '2,190',
    comments: '91',
    photoLabel: 'Travel Editorial · Dawn Viewpoint Munnar',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
  }, // Non-shopping #2
  {
    id: 't-02',
    creatorId: 'tara',
    category: 'Travel',
    time: '11h',
    caption: 'Waking up above the valley clouds in a quiet cedar cabin — zero agenda, just porch coffee.',
    likes: '1,620',
    comments: '52',
    photoLabel: 'Travel Photo · Munnar Cedar Cabin Porch',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    productId: 'munnar-cabin',
  },
  {
    id: 't-03',
    creatorId: 'kabir',
    category: 'Travel',
    time: '1d',
    caption: 'Four days in one 38L duffel that still slides under regional train seats.',
    likes: '930',
    comments: '28',
    photoLabel: 'Travel Photo · Weekender Duffel Carry',
    gradFrom: '#2A219E',
    gradTo: '#5B52F0',
    productId: 'weekender-duffel',
  },
  {
    id: 't-04',
    creatorId: 'tara',
    category: 'Travel',
    time: '2d',
    caption: 'Guided forest trail at sunrise followed by filter coffee in the stone courtyard.',
    likes: '1,110',
    comments: '35',
    photoLabel: 'Travel Photo · Coorg Mist Trail Stay',
    gradFrom: '#19145C',
    gradTo: '#4B3FE0',
    productId: 'coorg-trail-stay',
  },
  {
    id: 't-05',
    creatorId: 'kabir',
    category: 'Travel',
    time: '3d',
    caption: 'My simple 10-minute carry-on checklist before every overnight train — pack half the shirts you think you need.',
    likes: '845',
    comments: '41',
    photoLabel: 'Travel Editorial · Carry-On Checklist',
    gradFrom: '#1C1842',
    gradTo: '#5A50EE',
  }, // Non-shopping #3
  {
    id: 't-06',
    creatorId: 'tara',
    category: 'Travel',
    time: '3d',
    caption: 'Three compression cubes keep knits, rain shell and cables separated without wrinkles.',
    likes: '590',
    comments: '17',
    photoLabel: 'Travel Photo · Organized Packing Cubes',
    gradFrom: '#3A2FD0',
    gradTo: '#847BFF',
    productId: 'packing-cubes',
  },
  {
    id: 't-07',
    creatorId: 'kabir',
    category: 'Travel',
    time: '4d',
    caption: 'Returned to the cedar cabin for a quiet mid-week writing retreat — still my favourite mountain stay.',
    likes: '1,240',
    comments: '38',
    photoLabel: 'Travel Photo · Cedar Cabin Dusk',
    gradFrom: '#14122B',
    gradTo: '#4B3FE0',
    productId: 'munnar-cabin',
  },
  {
    id: 't-08',
    creatorId: 'tara',
    category: 'Travel',
    time: '5d',
    caption: 'Quick coastal hop with the packable duffel and two compression cubes — no checked bags.',
    likes: '670',
    comments: '20',
    photoLabel: 'Travel Photo · Coastal Station Platform',
    gradFrom: '#2C249E',
    gradTo: '#6C63FF',
    productId: 'weekender-duffel',
  },

  // --- FOOD (8 posts: 2 non-shopping + 6 tagged) ---
  {
    id: 'd-01',
    creatorId: 'rohan',
    category: 'Food',
    time: '6h',
    caption: 'Chikmagalur pour-over recipe: 15g medium-fine grind, 250g water at 93°C, three slow pours.',
    likes: '912',
    comments: '37',
    photoLabel: 'Food Editorial · Morning Pour-Over Notes',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
  }, // Non-shopping #4
  {
    id: 'd-02',
    creatorId: 'rohan',
    category: 'Food',
    time: '12h',
    caption: 'Retired my old plastic dripper for this matte stoneware pour-over kit — holds heat way better.',
    likes: '1,050',
    comments: '33',
    photoLabel: 'Food Photo · Stoneware Pour-Over Kit',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
    productId: 'pour-over-kit',
  },
  {
    id: 'd-03',
    creatorId: 'devika',
    category: 'Food',
    time: '1d',
    caption: 'Crusty sourdough flatbread finished with rosemary olive oil straight from the oven.',
    likes: '1,340',
    comments: '49',
    photoLabel: 'Food Photo · Rosemary Olive Oil Drizzle',
    gradFrom: '#FF7E61',
    gradTo: '#FFC7B7',
    productId: 'herb-oil-set',
  },
  {
    id: 'd-04',
    creatorId: 'devika',
    category: 'Food',
    time: '2d',
    caption: 'Golden blistered focaccia straight out of a well-seasoned 26cm cast-iron skillet.',
    likes: '1,480',
    comments: '56',
    photoLabel: 'Food Photo · Cast-Iron Skillet Focaccia',
    gradFrom: '#14122B',
    gradTo: '#FF6B4A',
    productId: 'cast-iron-skillet',
  },
  {
    id: 'd-05',
    creatorId: 'rohan',
    category: 'Food',
    time: '2d',
    caption: 'Speckled ceramic cups that fit comfortably in the palm for morning cortados.',
    likes: '620',
    comments: '16',
    photoLabel: 'Food Photo · Espresso Cup Pair',
    gradFrom: '#E85333',
    gradTo: '#FFA58D',
    productId: 'espresso-cups',
  },
  {
    id: 'd-06',
    creatorId: 'devika',
    category: 'Food',
    time: '3d',
    caption: 'Sunday farmers market haul: heirloom tomatoes, fresh basil and warm sourdough — dinner takes 15 minutes.',
    likes: '880',
    comments: '29',
    photoLabel: 'Food Editorial · Market Tomato Haul',
    gradFrom: '#FF6B4A',
    gradTo: '#FFB7A5',
  }, // Non-shopping #5
  {
    id: 'd-07',
    creatorId: 'rohan',
    category: 'Food',
    time: '4d',
    caption: 'Side-by-side tasting using the same stoneware pour-over dripper with washed vs natural beans.',
    likes: '530',
    comments: '15',
    photoLabel: 'Food Photo · Weekend Coffee Tasting',
    gradFrom: '#D84727',
    gradTo: '#FF8A6B',
    productId: 'pour-over-kit',
  },
  {
    id: 'd-08',
    creatorId: 'devika',
    category: 'Food',
    time: '5d',
    caption: 'Weeknight roasted cauliflower and garlic oil pasta — two pantry staples, one pan.',
    likes: '790',
    comments: '21',
    photoLabel: 'Food Photo · Pantry Herb Oil Pasta',
    gradFrom: '#FF7E61',
    gradTo: '#FFD2C6',
    productId: 'herb-oil-set',
  },

  // --- LIFESTYLE (8 posts: 2 non-shopping + 6 tagged) ---
  {
    id: 'l-01',
    creatorId: 'maya',
    category: 'Lifestyle',
    time: '1h',
    caption: 'Sunday afternoon reset — opened the linen curtains, cleared my reading corner and kept only five books out. Calm spaces cost nothing.',
    likes: '1,240',
    comments: '48',
    photoLabel: 'Lifestyle Editorial · Sunlit Reading Corner',
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
  }, // Non-shopping #6
  {
    id: 'l-02',
    creatorId: 'maya',
    category: 'Lifestyle',
    time: '7h',
    caption: 'Warm dimmable glow on the bedside shelf that makes reading before sleep feel effortless.',
    likes: '1,390',
    comments: '44',
    photoLabel: 'Lifestyle Photo · Arc Ceramic Table Lamp',
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
    productId: 'arc-lamp',
  },
  {
    id: 'l-03',
    creatorId: 'nisha',
    category: 'Lifestyle',
    time: '1d',
    caption: 'Honeycomb organic cotton throw that softens up after the first wash without trapping heat.',
    likes: '810',
    comments: '25',
    photoLabel: 'Lifestyle Photo · Woven Cotton Throw',
    gradFrom: '#5B52F0',
    gradTo: '#C9C4FF',
    productId: 'cotton-throw',
  },
  {
    id: 'l-04',
    creatorId: 'nisha',
    category: 'Lifestyle',
    time: '2d',
    caption: 'Subtle cedar and vetiver scent after dinner — clean burn and the ceramic jar doubles as a pen cup.',
    likes: '640',
    comments: '19',
    photoLabel: 'Lifestyle Photo · Ceramic Soy Candle',
    gradFrom: '#3A2FD0',
    gradTo: '#A9A1FF',
    productId: 'soy-candle',
  },
  {
    id: 'l-05',
    creatorId: 'maya',
    category: 'Lifestyle',
    time: '2d',
    caption: 'One carved ash wood tray by the door ended my daily search for keys and glasses.',
    likes: '755',
    comments: '21',
    photoLabel: 'Lifestyle Photo · Ash Desk Valet Tray',
    gradFrom: '#19145C',
    gradTo: '#847BFF',
    productId: 'ash-valet-tray',
  },
  {
    id: 'l-06',
    creatorId: 'nisha',
    category: 'Lifestyle',
    time: '3d',
    caption: 'Evening phone-off hour: warm tea, stretching and ten pages of fiction before bed.',
    likes: '920',
    comments: '34',
    photoLabel: 'Lifestyle Editorial · Phone-Free Evening Hour',
    gradFrom: '#5B52F0',
    gradTo: '#B8B3FF',
  }, // Non-shopping #7
  {
    id: 'l-07',
    creatorId: 'maya',
    category: 'Lifestyle',
    time: '4d',
    caption: 'Moved the Arc Ceramic Table Lamp onto my work desk — zero glare on calls at dusk.',
    likes: '690',
    comments: '18',
    photoLabel: 'Lifestyle Photo · Evening Desk Lamp Glow',
    gradFrom: '#3A2FD0',
    gradTo: '#847BFF',
    productId: 'arc-lamp',
  },
  {
    id: 'l-08',
    creatorId: 'nisha',
    category: 'Lifestyle',
    time: '5d',
    caption: 'Layered the woven throw across the reading bench with a soy candle on the side table.',
    likes: '580',
    comments: '13',
    photoLabel: 'Lifestyle Photo · Reading Bench Layers',
    gradFrom: '#4B3FE0',
    gradTo: '#C9C4FF',
    productId: 'cotton-throw',
  },

  // --- TECHNOLOGY (8 posts: 1 non-shopping + 7 tagged) ---
  {
    id: 'x-01',
    creatorId: 'arjun',
    category: 'Technology',
    time: '8h',
    caption: 'Three weeks of flights and busy cafés later — these compact ANC headphones still fold flat into my coat pocket.',
    likes: '1,405',
    comments: '53',
    photoLabel: 'Technology Photo · Northline Fold ANC',
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
    productId: 'fold-anc',
  },
  {
    id: 'x-02',
    creatorId: 'sana',
    category: 'Technology',
    time: '14h',
    caption: 'Weighted aluminum pad stays put when lifting the phone one-handed off the nightstand.',
    likes: '870',
    comments: '27',
    photoLabel: 'Technology Photo · Magnetic Charging Pad',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    productId: 'mag-charging-pad',
  },
  {
    id: 'x-03',
    creatorId: 'sana',
    category: 'Technology',
    time: '1d',
    caption: 'Low-profile 65% mechanical keys that fit inside a tablet sleeve for café writing sessions.',
    likes: '1,120',
    comments: '39',
    photoLabel: 'Technology Photo · Compact Travel Keyboard',
    gradFrom: '#241D85',
    gradTo: '#5B52F0',
    productId: 'travel-keyboard',
  },
  {
    id: 'x-04',
    creatorId: 'arjun',
    category: 'Technology',
    time: '2d',
    caption: 'Replaced both my laptop brick and HDMI dongle with one palm-sized 65W GaN hub.',
    likes: '960',
    comments: '30',
    photoLabel: 'Technology Photo · 65W GaN USB-C Hub',
    gradFrom: '#14122B',
    gradTo: '#6C63FF',
    productId: 'gan-usb-hub',
  },
  {
    id: 'x-05',
    creatorId: 'sana',
    category: 'Technology',
    time: '3d',
    caption: 'Five tiny macOS & focus-mode tweaks that cut my desk distractions in half without buying any new gear.',
    likes: '1,310',
    comments: '46',
    photoLabel: 'Technology Editorial · Distraction-Free Desk',
    gradFrom: '#14122B',
    gradTo: '#5A50EE',
  }, // Non-shopping #8
  {
    id: 'x-06',
    creatorId: 'arjun',
    category: 'Technology',
    time: '3d',
    caption: 'Battery check after a week of daily train commutes: still 35% left on the Fold ANC.',
    likes: '740',
    comments: '23',
    photoLabel: 'Technology Photo · Commute ANC Battery Log',
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
    productId: 'fold-anc',
  },
  {
    id: 'x-07',
    creatorId: 'sana',
    category: 'Technology',
    time: '4d',
    caption: 'Clean two-cable travel tech pouch: 65W GaN hub + compact wireless keyboard.',
    likes: '650',
    comments: '19',
    photoLabel: 'Technology Photo · Travel Tech Pouch',
    gradFrom: '#241D85',
    gradTo: '#6C63FF',
    productId: 'travel-keyboard',
  },
  {
    id: 'x-08',
    creatorId: 'arjun',
    category: 'Technology',
    time: '5d',
    caption: 'Desk surface cleanup with one magnetic charging dock keeping cables out of sight.',
    likes: '590',
    comments: '16',
    photoLabel: 'Technology Photo · Minimal Charging Setup',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    productId: 'mag-charging-pad',
  },
];

// Helpers to guarantee consistent product/creator/partner data everywhere
export const PARTNER_BY_ID = Object.fromEntries(DEMO_PARTNERS.map((p) => [p.id, p])) as Record<string, DemoPartner>;
export const CREATOR_BY_ID = Object.fromEntries(DEMO_CREATORS.map((c) => [c.id, c])) as Record<string, DemoCreator>;
export const PRODUCT_BY_ID = Object.fromEntries(DEMO_PRODUCTS.map((p) => [p.id, p])) as Record<string, DemoProduct>;

export interface FeedPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorInitials: string;
  authorType: 'Creator' | 'Business';
  verified: boolean;
  category: CategoryName;
  time: string;
  caption: string;
  likes: string;
  comments: string;
  photoLabel: string;
  gradFrom: string;
  gradTo: string;
  isShopping: boolean;
  productTitle?: string;
  productPrice?: string;
  partnerName?: string;
  partnerDomain?: string;
  disclosureText?: string;
}

export function toFeedPost(sample: SamplePost): FeedPost {
  const creator = CREATOR_BY_ID[sample.creatorId];
  const product = sample.productId ? PRODUCT_BY_ID[sample.productId] : undefined;
  const partner = product ? PARTNER_BY_ID[product.partnerId] : undefined;
  return {
    id: sample.id,
    authorName: creator.name,
    authorHandle: creator.username,
    authorInitials: creator.initials,
    authorType: 'Creator',
    verified: !!partner,
    category: sample.category,
    time: sample.time,
    caption: sample.caption,
    likes: sample.likes,
    comments: sample.comments,
    photoLabel: sample.photoLabel,
    gradFrom: sample.gradFrom,
    gradTo: sample.gradTo,
    isShopping: !!product,
    productTitle: product?.title,
    productPrice: product?.price,
    partnerName: partner?.name,
    partnerDomain: partner?.domain,
    disclosureText: product ? 'Affiliate Link · May earn commission' : undefined,
  };
}

// Mixed Home single-column vertical feed across all 5 categories (non-shopping + selective tagged posts)
export const HOME_FEED_POSTS: FeedPost[] = [
  toFeedPost(SAMPLE_POSTS.find((p) => p.id === 'l-01')!), // Lifestyle (non-shopping)
  toFeedPost(SAMPLE_POSTS.find((p) => p.id === 'f-01')!), // Fashion (tagged: Washed Linen Trench Coat)
  toFeedPost(SAMPLE_POSTS.find((p) => p.id === 't-01')!), // Travel (non-shopping)
  toFeedPost(SAMPLE_POSTS.find((p) => p.id === 'd-02')!), // Food (tagged: Single-Origin Pour-Over Kit)
  toFeedPost(SAMPLE_POSTS.find((p) => p.id === 'x-01')!), // Technology (tagged: Northline Fold ANC Headphones)
];

export const FASHION_PRODUCTS = DEMO_PRODUCTS.filter((p) => p.category === 'Fashion').slice(0, 2).map((p) => ({
  title: p.title,
  partner: PARTNER_BY_ID[p.partnerId].name,
  price: p.price,
  gradFrom: p.gradFrom,
  gradTo: p.gradTo,
  saved: p.id === 'linen-trench',
}));

const primaryProduct = PRODUCT_BY_ID['linen-trench'];
const primaryPartner = PARTNER_BY_ID[primaryProduct.partnerId];

export const FEATURED_PRODUCT_DETAIL = {
  id: primaryProduct.id,
  title: primaryProduct.title,
  category: primaryProduct.category,
  price: primaryProduct.price,
  partnerName: primaryPartner.name,
  partnerMonogram: primaryPartner.monogram,
  partnerDomain: primaryPartner.domain,
  destinationUrl: `https://${primaryPartner.domain}/${primaryProduct.id}`,
  demoVerificationLabel: primaryPartner.demoBadge,
  description: primaryProduct.description,
  highlights: ['100% Washed Linen', 'Breathable Weave', 'External Partner Listing'],
  affiliateDisclosure:
    `Affiliate Link · KURIVA may earn a commission from qualifying purchases. You will buy directly on ${primaryPartner.name}’s website.`,
  gradFrom: primaryProduct.gradFrom,
  gradTo: primaryProduct.gradTo,
} as const;

export const SAVE_SHEET_COLLECTIONS = [
  { id: 'fashion-inspiration', name: 'Fashion Inspiration', count: '14 items', category: 'Fashion', selected: true },
  { id: 'travel-wishlist', name: 'Travel Wishlist', count: '9 items', category: 'Travel', selected: false },
  { id: 'tech-discoveries', name: 'Tech Discoveries', count: '6 items', category: 'Technology', selected: false },
] as const;

// One representative approved product per category for Screen 12 catalogue (all 5 categories equally)
export const APPROVED_PRODUCT_CATALOGUE = (
  ['linen-trench', 'munnar-cabin', 'pour-over-kit', 'arc-lamp', 'fold-anc'] as const
).map((id) => {
  const prod = PRODUCT_BY_ID[id];
  const partner = PARTNER_BY_ID[prod.partnerId];
  return {
    id: prod.id,
    title: prod.title,
    price: prod.price,
    partnerName: partner.name,
    partnerDomain: partner.domain,
    category: prod.category,
    selected: id === 'linen-trench',
  };
});

export const PROFILE_DATA = {
  displayName: 'Aarav Krishnan',
  username: '@aarav.kuriva',
  initials: 'AK',
  bio: 'Exploring thoughtful everyday finds across fashion, travel, food, lifestyle & tech. Saving favourites to share.',
  stats: { posts: '24', followers: '1.8k', following: '142' },
  interests: ['Fashion', 'Travel', 'Lifestyle'],
  // Reuses existing creators on Profile (Maya Kapoor, Elena Vance, Kabir Sen, Arjun Mehta)
  followedCreators: (['maya', 'elena', 'kabir', 'arjun'] as const).map((id) => {
    const c = CREATOR_BY_ID[id];
    return {
      name: c.name,
      handle: c.username,
      initials: c.initials,
      category: c.category,
      gradFrom: c.gradFrom,
      gradTo: c.gradTo,
    };
  }),
  posts: [
    { title: primaryProduct.title, category: primaryProduct.category, tag: 'Discovery · Affiliate Link' },
    { title: 'Sunday Desk Declutter', category: 'Lifestyle', tag: 'Post · Editorial' },
  ],
} as const;

export const REPORT_OPTIONS = [
  { id: 'inappropriate', label: 'Inappropriate post', selected: false },
  { id: 'misleading', label: 'Misleading recommendation', selected: true },
  { id: 'wrong-link', label: 'Wrong product link', selected: false },
  { id: 'broken-link', label: 'Broken link', selected: false },
  { id: 'suspicious-partner', label: 'Suspicious partner', selected: false },
  { id: 'other', label: 'Other', selected: false },
] as const;

export const CONTENT_LIBRARY_STATS = {
  totalPosts: SAMPLE_POSTS.length,
  nonShoppingPosts: SAMPLE_POSTS.filter((p) => !p.productId).length,
  taggedPosts: SAMPLE_POSTS.filter((p) => !!p.productId).length,
  totalCreators: DEMO_CREATORS.length,
  totalPartners: DEMO_PARTNERS.length,
  totalProducts: DEMO_PRODUCTS.length,
} as const;
