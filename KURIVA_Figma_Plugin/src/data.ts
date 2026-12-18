// KURIVA Prototype 1 — Design Tokens, Official Vector Logo & Balanced 5-Category Content

export const BRAND = {
  name: 'KURIVA',
  tagline: 'Discover · Explore · Connect',
  projectName: 'KURIVA — Prototype 1 — Discovery & Affiliate Links',
  intro:
    'Discover trusted creator picks, inspiring ideas and verified businesses across every category you care about.',
} as const;

export const OFFICIAL_COLORS = {
  indigo: '#3A2FD0',
  coral: '#FF6B4A',
  navy: '#14122B',
  coolWhite: '#F8F8FC',
} as const;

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
};

export function iconSvg(name: keyof typeof ICONS, hex: string, size = 20): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${hex}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" color="${hex}">${ICONS[name]}</svg>`;
}

export const COLOR_PALETTE = {
  // Official Brand
  'brand/indigo': { light: '#3A2FD0', dark: '#3A2FD0', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/coral': { light: '#FF6B4A', dark: '#FF6B4A', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/navy': { light: '#14122B', dark: '#14122B', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },
  'brand/coolWhite': { light: '#F8F8FC', dark: '#F8F8FC', scopes: ['FRAME_FILL', 'SHAPE_FILL', 'TEXT_FILL'] as VariableScope[] },

  // Surfaces
  'bg/canvas': { light: '#F8F8FC', dark: '#0D0B1D', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/surface': { light: '#FFFFFF', dark: '#14122B', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/muted': { light: '#EFEFF7', dark: '#1E1B3D', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/indigoSoft': { light: '#ECEAFF', dark: '#241E66', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/coralSoft': { light: '#FFF0EC', dark: '#3D201B', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },
  'bg/successSoft': { light: '#E7F6EF', dark: '#113428', scopes: ['FRAME_FILL', 'SHAPE_FILL'] as VariableScope[] },

  // Text
  'text/primary': { light: '#14122B', dark: '#F8F8FC', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/secondary': { light: '#52506E', dark: '#BCB9D8', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/tertiary': { light: '#7E7B99', dark: '#8A87AA', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/onPrimary': { light: '#FFFFFF', dark: '#FFFFFF', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/indigo': { light: '#3A2FD0', dark: '#A69FFF', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/coral': { light: '#D84727', dark: '#FF9880', scopes: ['TEXT_FILL'] as VariableScope[] },
  'text/success': { light: '#137A55', dark: '#5EE0AF', scopes: ['TEXT_FILL'] as VariableScope[] },

  // Borders & Actions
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
  name: string;
  count: string;
  selectedDefault: boolean;
  gradFrom: string;
  gradTo: string;
  accent: string;
}

// Equal representation across all 5 requested categories
export const CATEGORIES_5: CategoryItem[] = [
  {
    id: 'fashion',
    name: 'Fashion',
    count: '142 finds',
    selectedDefault: true,
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
    accent: '#FF6B4A',
  },
  {
    id: 'travel',
    name: 'Travel',
    count: '138 finds',
    selectedDefault: true,
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    accent: '#FF6B4A',
  },
  {
    id: 'food',
    name: 'Food',
    count: '145 finds',
    selectedDefault: false,
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
    accent: '#14122B',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    count: '140 finds',
    selectedDefault: true,
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
    accent: '#FF6B4A',
  },
  {
    id: 'technology',
    name: 'Technology',
    count: '139 finds',
    selectedDefault: false,
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
    accent: '#F8F8FC',
  },
];

export interface FeedPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorInitials: string;
  authorType: 'Creator' | 'Business';
  verified: boolean;
  category: 'Fashion' | 'Travel' | 'Food' | 'Lifestyle' | 'Technology';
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
  disclosureText?: string;
}

// Home single-column vertical feed: mixed creator & business posts across all 5 categories,
// combining ordinary inspirational posts and selective shopping posts.
export const HOME_FEED_POSTS: FeedPost[] = [
  {
    id: 'post-lifestyle-ordinary',
    authorName: 'Maya Kapoor',
    authorHandle: '@mayamakes.space',
    authorInitials: 'MK',
    authorType: 'Creator',
    verified: false,
    category: 'Lifestyle',
    time: '1h',
    caption:
      'Sunday afternoon reset — opened the linen curtains, cleared my reading corner and kept only five books on the shelf. Calm spaces cost nothing.',
    likes: '1,240',
    comments: '48',
    photoLabel: 'Editorial Lifestyle Photo · Sunlit Reading Corner',
    gradFrom: '#4B3FE0',
    gradTo: '#A19BFF',
    isShopping: false,
  },
  {
    id: 'post-fashion-shopping',
    authorName: 'Elena Vance',
    authorHandle: '@elenastyles',
    authorInitials: 'EV',
    authorType: 'Creator',
    verified: false,
    category: 'Fashion',
    time: '3h',
    caption:
      'Relaxed tailoring for humid evenings — breathable washed linen that drapes cleanly over wide-leg trousers. Linked the exact trench below.',
    likes: '1,840',
    comments: '64',
    photoLabel: 'Editorial Fashion Photo · Relaxed Linen Trench',
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
    isShopping: true,
    productTitle: 'Washed Linen Trench Coat',
    productPrice: '₹4,850',
    partnerName: 'Atelier Veda',
    disclosureText: 'Affiliate link · May earn commission',
  },
  {
    id: 'post-travel-ordinary',
    authorName: 'Kabir Sen',
    authorHandle: '@kabirwanders',
    authorInitials: 'KS',
    authorType: 'Creator',
    verified: false,
    category: 'Travel',
    time: '5h',
    caption:
      '6:15 AM mist rolling over the tea terraces in Munnar before the trails wake up. Save this viewpoint if you are heading south next month.',
    likes: '2,190',
    comments: '91',
    photoLabel: 'Editorial Travel Photo · Misty Ridge Trail',
    gradFrom: '#14122B',
    gradTo: '#3A2FD0',
    isShopping: false,
  },
  {
    id: 'post-food-business',
    authorName: 'Roast & Hearth',
    authorHandle: '@roastandhearth',
    authorInitials: 'RH',
    authorType: 'Business',
    verified: true,
    category: 'Food',
    time: '8h',
    caption:
      'Fresh single-origin pour-over notes from Chikmagalur — toasted almond, dark plum and a bright finish. Weekend tasting flights open till 6 PM.',
    likes: '912',
    comments: '37',
    photoLabel: 'Editorial Food Photo · Morning Pour-Over & Pastry',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
    isShopping: false,
  },
  {
    id: 'post-tech-shopping',
    authorName: 'Arjun Mehta',
    authorHandle: '@arjun.tech',
    authorInitials: 'AM',
    authorType: 'Creator',
    verified: false,
    category: 'Technology',
    time: '1d',
    caption:
      'Three weeks of flights and busy cafés later — these compact ANC headphones still fold flat into my coat pocket with zero creak.',
    likes: '1,405',
    comments: '53',
    photoLabel: 'Editorial Tech Photo · Minimal Matte Headphones',
    gradFrom: '#1C1842',
    gradTo: '#4B3FE0',
    isShopping: true,
    productTitle: 'Northline Fold ANC Headphones',
    productPrice: '₹7,999',
    partnerName: 'Northline Audio',
    disclosureText: 'Affiliate link · May earn commission',
  },
];

export const FASHION_PRODUCTS = [
  {
    title: 'Washed Linen Trench Coat',
    partner: 'Atelier Veda',
    price: '₹4,850',
    gradFrom: '#3A2FD0',
    gradTo: '#6C63FF',
    saved: true,
  },
  {
    title: 'Structured Canvas Tote',
    partner: 'Kora Goods',
    price: '₹2,190',
    gradFrom: '#FF6B4A',
    gradTo: '#FF9E87',
    saved: false,
  },
];

export const FEATURED_PRODUCT_DETAIL = {
  id: 'linen-trench',
  title: 'Washed Linen Trench Coat',
  category: 'Fashion',
  price: '₹4,850',
  partnerName: 'Atelier Veda',
  partnerMonogram: 'AV',
  partnerDomain: 'atelierveda.example',
  destinationUrl: 'https://atelierveda.example/washed-linen-trench',
  demoVerificationLabel: 'Demo verified partner (Prototype only)',
  description:
    'Relaxed-fit washed linen coat tailored in small batches for breathable everyday layering. Sold and fulfilled externally by Atelier Veda.',
  highlights: ['100% Washed Linen', 'Breathable Weave', 'External Partner Listing'],
  affiliateDisclosure:
    'Affiliate Link · KURIVA may earn a commission from qualifying purchases. You will buy directly on Atelier Veda’s website.',
  gradFrom: '#3A2FD0',
  gradTo: '#6C63FF',
} as const;

export const SAVE_SHEET_COLLECTIONS = [
  { id: 'fashion-inspiration', name: 'Fashion Inspiration', count: '14 items', category: 'Fashion', selected: true },
  { id: 'travel-wishlist', name: 'Travel Wishlist', count: '9 items', category: 'Travel', selected: false },
  { id: 'tech-discoveries', name: 'Tech Discoveries', count: '6 items', category: 'Technology', selected: false },
] as const;
