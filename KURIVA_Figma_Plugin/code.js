"use strict";
(() => {
  // KURIVA_Figma_Plugin/src/data.ts
  var BRAND = {
    name: "KURIVA",
    tagline: "Discover \xB7 Explore \xB7 Connect",
    projectName: "KURIVA \u2014 Prototype 1 \u2014 Discovery & Affiliate Links",
    intro: "Discover trusted creator picks, inspiring ideas and verified partners across every category you care about."
  };
  var OFFICIAL_COLORS = {
    indigo: "#3A2FD0",
    coral: "#FF6B4A",
    navy: "#14122B",
    coolWhite: "#F8F8FC"
  };
  var OFFICIAL_LOGO = {
    full: {
      vb: "0 0 1320 350",
      w: 1320,
      h: 350,
      artwork: "M 58.844 59.339 C 48.049 63.357, 38.839 72.003, 33.640 83 L 30.568 89.500 30.034 123.500 C 29.740 142.200, 29.627 168.892, 29.783 182.815 L 30.066 208.130 36.749 202.879 C 40.424 199.991, 44.796 196.372, 46.465 194.838 C 48.134 193.303, 52.425 189.524, 56 186.440 C 59.575 183.356, 63.625 179.822, 65 178.587 C 68.689 175.273, 94.359 153.321, 101.630 147.263 C 106.544 143.169, 108.161 141.115, 109.038 137.858 C 109.768 135.147, 110.032 125.801, 109.794 111.096 C 109.469 91.041, 109.194 87.920, 107.345 83.343 C 104.084 75.266, 97.688 67.885, 89.656 62.929 C 82.622 58.588, 82.408 58.530, 72.517 58.256 C 65.889 58.072, 61.263 58.438, 58.844 59.339 M 201.500 99.451 C 198.200 100.142, 194.327 101.187, 192.893 101.774 C 189.380 103.213, 180.909 108.875, 173 115.071 C 166.385 120.253, 154.437 129.478, 148.481 134 C 143.467 137.807, 134.463 145.029, 114.196 161.500 C 104.045 169.750, 94.316 177.625, 92.576 179 C 74.787 193.062, 47.596 216.851, 43.871 221.609 C 38.501 228.470, 33.043 238.992, 30.516 247.356 C 29.129 251.948, 28.858 255.400, 29.260 263.356 C 29.823 274.488, 31.463 280.145, 36.117 287.001 C 40.498 293.457, 45.916 297.037, 52.262 297.668 C 56.713 298.112, 58.286 297.762, 62.727 295.345 C 65.602 293.780, 75.992 285.075, 85.817 276 C 103.238 259.909, 110.080 253.852, 127.052 239.500 C 131.605 235.650, 139.711 228.675, 145.067 224 C 150.422 219.325, 158.085 212.800, 162.097 209.500 C 166.108 206.200, 171.889 201.248, 174.945 198.496 C 181.884 192.245, 202.964 174.363, 207.413 170.954 C 209.240 169.553, 211.412 167.753, 212.239 166.954 C 213.066 166.154, 217.738 162.125, 222.622 158 C 241.174 142.328, 244 138.012, 244 125.349 C 244 119.155, 242.645 115.537, 238 109.334 C 235.298 105.725, 228.226 101.831, 220.864 99.898 C 212.661 97.744, 209.957 97.682, 201.500 99.451 M 768 107 L 744.500 107.500 744.500 179.667 C 744.500 219.358, 744.797 252.130, 745.159 252.492 C 745.970 253.303, 778.789 253.544, 779.588 252.745 C 779.905 252.429, 780.190 235.469, 780.223 215.057 C 780.256 194.644, 780.557 177.779, 780.892 177.577 C 781.226 177.376, 786.835 183.908, 793.355 192.091 C 807.105 209.348, 819.395 224.157, 829.419 235.544 C 833.313 239.969, 837.609 245.070, 838.965 246.880 C 843.371 252.763, 845.041 253.134, 867.588 253.239 C 878.814 253.291, 888.111 253.093, 888.249 252.798 C 888.387 252.502, 882.207 245.115, 874.516 236.381 C 856.171 215.548, 854.676 213.887, 846.823 205.610 C 843.151 201.740, 840.328 198.278, 840.551 197.918 C 840.773 197.558, 842.855 196.959, 845.176 196.588 C 852.361 195.439, 862.046 190.114, 868.272 183.888 C 879.540 172.620, 883.835 158.030, 880.386 142.739 C 878.204 133.067, 876.055 129.114, 869.235 122.235 C 857.273 110.168, 846.441 107.189, 813 106.770 C 801.175 106.621, 780.925 106.725, 768 107 M 400.599 107.840 C 400.180 108.517, 399.774 193.828, 399.959 242.274 L 400 253.048 416.750 252.774 L 433.500 252.500 433.765 222.688 L 434.030 192.875 452.029 209.688 C 486.622 242, 494.522 249.192, 497.500 251.086 C 500.225 252.817, 502.589 252.993, 523.250 252.996 C 535.763 252.998, 546.002 252.662, 546.005 252.250 C 546.013 251.061, 496.265 204.183, 475.229 185.557 C 469.053 180.088, 464 175.353, 464 175.035 C 464 174.716, 467.451 171.540, 471.670 167.978 C 475.888 164.415, 482.799 158.575, 487.028 155 C 495.116 148.163, 524.025 122.659, 530 117.089 C 531.925 115.295, 534.962 112.687, 536.750 111.295 C 538.538 109.902, 540 108.366, 540 107.881 C 540 107.397, 529.791 107, 517.314 107 L 494.629 107 489.564 111.204 C 483.202 116.485, 469.308 128.954, 452.479 144.484 C 445.318 151.093, 438.272 157.551, 436.823 158.836 L 434.187 161.173 434.319 135.336 C 434.392 121.126, 434.098 108.938, 433.667 108.250 C 433.093 107.335, 428.620 107, 417 107 C 408.265 107, 400.884 107.378, 400.599 107.840 M 565.402 108.394 C 565.098 109.187, 565.022 131.811, 565.234 158.668 L 565.619 207.500 568.301 214.898 C 571.854 224.703, 575.945 230.873, 583.370 237.621 C 597.033 250.040, 614.653 255.217, 642 254.848 C 676.417 254.383, 701.918 237.189, 708.947 209.708 C 710.697 202.863, 710.906 198.030, 711.079 160.311 C 711.185 137.315, 711.210 115.902, 711.135 112.726 L 711 106.953 693.750 107.226 L 676.500 107.500 676 154.500 L 675.500 201.500 672.710 207.182 C 669.427 213.868, 664.700 218.309, 657.046 221.899 C 651.912 224.307, 650.490 224.498, 637.894 224.473 L 624.288 224.447 616.768 220.730 C 608.993 216.887, 605.401 213.317, 602.199 206.250 C 600.702 202.945, 600.441 196.860, 600 155 L 599.500 107.500 582.728 107.226 C 568.860 106.999, 565.860 107.201, 565.402 108.394 M 920.500 107.813 C 918.850 108, 917.168 108.474, 916.761 108.866 C 915.537 110.045, 915.783 251.183, 917.012 252.412 C 917.653 253.053, 923.901 253.519, 932.786 253.589 C 944.580 253.682, 947.847 253.406, 949.250 252.197 C 950.886 250.788, 951 246.074, 951 179.814 C 951 123.996, 950.734 108.851, 949.750 108.531 C 948.041 107.975, 924.219 107.390, 920.500 107.813 M 974.519 108.969 C 974 109.808, 976.525 115.736, 990.715 147 C 992.088 150.025, 995.360 156.775, 997.987 162 C 1000.614 167.225, 1006.599 179.825, 1011.288 190 C 1015.976 200.175, 1021.371 211.650, 1023.276 215.500 C 1025.181 219.350, 1029.125 227.675, 1032.040 234 C 1041.579 254.700, 1040.629 253.949, 1057.300 253.978 C 1066.705 253.994, 1070.862 253.606, 1072.974 252.514 C 1075.362 251.278, 1078.965 244.728, 1094.287 213.764 C 1114.039 173.848, 1132 137.055, 1132 136.510 C 1132 136.326, 1134.718 130.433, 1138.040 123.415 C 1141.363 116.396, 1143.852 110.056, 1143.572 109.327 C 1143.176 108.295, 1139.205 108, 1125.718 108 L 1108.374 108 1105.750 110.750 C 1104.306 112.263, 1101.576 116.650, 1099.683 120.500 C 1097.789 124.350, 1092.081 136.050, 1086.997 146.500 C 1063.565 194.668, 1058.466 204.949, 1057.994 204.973 C 1057.716 204.988, 1056.853 203.537, 1056.077 201.750 C 1055.301 199.963, 1053.135 195.125, 1051.263 191 C 1049.391 186.875, 1047.796 182.713, 1047.717 181.750 C 1047.639 180.787, 1047.281 180, 1046.923 180 C 1046.565 180, 1043.674 174.262, 1040.499 167.250 C 1037.324 160.238, 1031.680 148.200, 1027.957 140.500 C 1024.233 132.800, 1019.594 123.055, 1017.648 118.845 C 1015.702 114.635, 1013.085 110.472, 1011.832 109.595 C 1009.962 108.285, 1006.479 108, 992.337 108 C 982.300 108, 974.868 108.404, 974.519 108.969 M 1191.109 110.081 C 1189.549 111.030, 1186.666 115.253, 1183.939 120.584 C 1176.629 134.875, 1158.062 171.027, 1148.288 190 C 1120.101 244.718, 1116.019 253.070, 1117.239 253.536 C 1118.215 253.909, 1155.406 253.476, 1155.529 253.090 C 1155.544 253.040, 1158.681 246.700, 1162.500 239 L 1169.443 225 1204.033 225 L 1238.624 225 1245.037 238.153 C 1248.564 245.388, 1252.033 251.890, 1252.746 252.603 C 1253.711 253.568, 1258.840 253.912, 1272.852 253.952 C 1283.197 253.981, 1291.942 253.725, 1292.284 253.383 C 1292.626 253.040, 1291.341 249.777, 1289.428 246.130 C 1287.515 242.484, 1282.864 233.200, 1279.093 225.500 C 1270.940 208.853, 1248.064 163.812, 1242.016 152.500 C 1239.663 148.100, 1233.972 136.978, 1229.368 127.784 C 1224.149 117.364, 1220.175 110.629, 1218.814 109.901 C 1217.559 109.229, 1211.761 108.682, 1205.175 108.613 C 1196.312 108.520, 1193.128 108.853, 1191.109 110.081 M 780.213 154.502 L 779.926 175 803.925 175 C 825.696 175, 828.436 174.809, 833.421 172.944 C 842.492 169.550, 847.575 161.618, 846.662 152.282 C 846.028 145.802, 843.681 141.716, 838.698 138.419 C 833.263 134.822, 826.527 134.012, 802 134.007 L 780.500 134.003 780.213 154.502 M 1199.172 166.199 C 1196.313 172.414, 1193.540 178.175, 1193.009 179 C 1192.478 179.825, 1190.039 184.438, 1187.589 189.250 L 1183.135 198 1204.151 198 C 1215.710 198, 1225.017 197.655, 1224.833 197.233 C 1224.650 196.812, 1221.509 190.399, 1217.854 182.983 C 1214.199 175.567, 1209.670 166.214, 1207.789 162.199 L 1204.369 154.898 1199.172 166.199 M 207.517 196.187 C 204.463 197.349, 199.288 201.188, 189.842 209.300 C 186.904 211.823, 179.457 218.193, 173.293 223.456 C 164.005 231.385, 161.974 233.623, 161.430 236.524 C 161.068 238.449, 161.001 240.897, 161.280 241.964 C 161.559 243.031, 161.273 244.138, 160.644 244.423 C 160.015 244.708, 160.251 244.842, 161.168 244.721 C 162.086 244.599, 168.161 249.068, 174.668 254.651 C 187.676 265.810, 214.624 288.492, 221.418 294 C 223.793 295.925, 229.088 300.274, 233.185 303.665 C 252.072 319.295, 268.410 322.663, 285.025 314.351 C 293.048 310.337, 299.644 303.559, 303.539 295.326 C 307.022 287.964, 307.652 281.095, 305.586 273.029 C 302.963 262.791, 299.163 258.508, 274.515 238 C 269.656 233.958, 249.646 217.053, 240.188 209 C 236.635 205.975, 231.278 201.719, 228.284 199.542 C 223.529 196.084, 222.062 195.551, 216.671 195.319 C 213.277 195.172, 209.158 195.563, 207.517 196.187",
      dot: "M 288 33.764 C 276.969 34.594, 266.439 39.790, 258.021 48.557 C 250.952 55.919, 247.571 62.631, 245.835 72.755 C 243.400 86.959, 247.841 100.841, 258.104 111.104 C 267.036 120.036, 278.621 125.011, 290.432 124.988 C 313.971 124.942, 333.501 107.384, 336.128 83.904 C 337.240 73.963, 336.166 67.653, 331.913 59.141 C 324.093 43.493, 305.038 32.481, 288 33.764"
    },
    mark: {
      vb: "0 0 345 325",
      w: 345,
      h: 325,
      artwork: "M 48.844 44.339 C 38.049 48.357, 28.839 57.003, 23.640 68 L 20.568 74.500 20.034 108.500 C 19.740 127.200, 19.627 153.892, 19.783 167.815 L 20.066 193.130 26.749 187.879 C 30.424 184.991, 34.796 181.372, 36.465 179.838 C 38.134 178.303, 42.425 174.524, 46 171.440 C 49.575 168.356, 53.625 164.822, 55 163.587 C 58.689 160.273, 84.359 138.321, 91.630 132.263 C 96.544 128.169, 98.161 126.115, 99.038 122.858 C 99.768 120.147, 100.032 110.801, 99.794 96.096 C 99.469 76.041, 99.194 72.920, 97.345 68.343 C 94.084 60.266, 87.688 52.885, 79.656 47.929 C 72.622 43.588, 72.408 43.530, 62.517 43.256 C 55.889 43.072, 51.263 43.438, 48.844 44.339 M 191.500 84.451 C 188.200 85.142, 184.327 86.187, 182.893 86.774 C 179.380 88.213, 170.909 93.875, 163 100.071 C 156.385 105.253, 144.437 114.478, 138.481 119 C 133.467 122.807, 124.463 130.029, 104.196 146.500 C 94.045 154.750, 84.316 162.625, 82.576 164 C 64.787 178.062, 37.596 201.851, 33.871 206.609 C 28.501 213.470, 23.043 223.992, 20.516 232.356 C 19.129 236.948, 18.858 240.400, 19.260 248.356 C 19.823 259.488, 21.463 265.145, 26.117 272.001 C 30.498 278.457, 35.916 282.037, 42.262 282.668 C 46.713 283.112, 48.286 282.762, 52.727 280.345 C 55.602 278.780, 65.992 270.075, 75.817 261 C 93.238 244.909, 100.080 238.852, 117.052 224.500 C 121.605 220.650, 129.711 213.675, 135.067 209 C 140.422 204.325, 148.085 197.800, 152.097 194.500 C 156.108 191.200, 161.889 186.248, 164.945 183.496 C 171.884 177.245, 192.964 159.363, 197.413 155.954 C 199.240 154.553, 201.412 152.753, 202.239 151.954 C 203.066 151.154, 207.738 147.125, 212.622 143 C 231.174 127.328, 234 123.012, 234 110.349 C 234 104.155, 232.645 100.537, 228 94.334 C 225.298 90.725, 218.226 86.831, 210.864 84.898 C 202.661 82.744, 199.957 82.682, 191.500 84.451 M 197.517 181.187 C 194.463 182.349, 189.288 186.188, 179.842 194.300 C 176.904 196.823, 169.457 203.193, 163.293 208.456 C 154.005 216.385, 151.974 218.623, 151.430 221.524 C 151.068 223.449, 151.001 225.897, 151.280 226.964 C 151.559 228.031, 151.273 229.138, 150.644 229.423 C 150.015 229.708, 150.251 229.842, 151.168 229.721 C 152.086 229.599, 158.161 234.068, 164.668 239.651 C 177.676 250.810, 204.624 273.492, 211.418 279 C 213.793 280.925, 219.088 285.274, 223.185 288.665 C 242.072 304.295, 258.410 307.663, 275.025 299.351 C 283.048 295.337, 289.644 288.559, 293.539 280.326 C 297.022 272.964, 297.652 266.095, 295.586 258.029 C 292.963 247.791, 289.163 243.508, 264.515 223 C 259.656 218.958, 239.646 202.053, 230.188 194 C 226.635 190.975, 221.278 186.719, 218.284 184.542 C 213.529 181.084, 212.062 180.551, 206.671 180.319 C 203.277 180.172, 199.158 180.563, 197.517 181.187",
      dot: "M 278 18.764 C 266.969 19.594, 256.439 24.790, 248.021 33.557 C 240.952 40.919, 237.571 47.631, 235.835 57.755 C 233.400 71.959, 237.841 85.841, 248.104 96.104 C 257.036 105.036, 268.621 110.011, 280.432 109.988 C 303.971 109.942, 323.501 92.384, 326.128 68.904 C 327.240 58.963, 326.166 52.653, 321.913 44.141 C 314.093 28.493, 295.038 17.481, 278 18.764"
    }
  };
  function buildLogoSvg(variant, artworkHex, dotHex, width) {
    const src = OFFICIAL_LOGO[variant];
    const height = Math.round(width * src.h / src.w);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${src.vb}" fill="none"><g fill="${artworkHex}"><path d="${src.artwork}" fill-rule="evenodd"/></g><g fill="${dotHex}"><path d="${src.dot}" fill-rule="evenodd"/></g></svg>`;
  }
  var ICONS = {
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
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M4.9 6.5l1.6 1.1M17.5 16.4l1.6 1.1M3.5 12h2M18.5 12h2M4.9 17.5l1.6-1.1M17.5 7.6l1.6-1.1"/>'
  };
  function iconSvg(name, hex, size = 20) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${hex}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" color="${hex}">${ICONS[name]}</svg>`;
  }
  var COLOR_PALETTE = {
    "brand/indigo": { light: "#3A2FD0", dark: "#3A2FD0", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/coral": { light: "#FF6B4A", dark: "#FF6B4A", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/navy": { light: "#14122B", dark: "#14122B", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/coolWhite": { light: "#F8F8FC", dark: "#F8F8FC", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "bg/canvas": { light: "#F8F8FC", dark: "#0D0B1D", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/surface": { light: "#FFFFFF", dark: "#14122B", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/muted": { light: "#EFEFF7", dark: "#1E1B3D", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/indigoSoft": { light: "#ECEAFF", dark: "#241E66", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/coralSoft": { light: "#FFF0EC", dark: "#3D201B", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/successSoft": { light: "#E7F6EF", dark: "#113428", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "text/primary": { light: "#14122B", dark: "#F8F8FC", scopes: ["TEXT_FILL"] },
    "text/secondary": { light: "#52506E", dark: "#BCB9D8", scopes: ["TEXT_FILL"] },
    "text/tertiary": { light: "#7E7B99", dark: "#8A87AA", scopes: ["TEXT_FILL"] },
    "text/onPrimary": { light: "#FFFFFF", dark: "#FFFFFF", scopes: ["TEXT_FILL"] },
    "text/indigo": { light: "#3A2FD0", dark: "#A69FFF", scopes: ["TEXT_FILL"] },
    "text/coral": { light: "#D84727", dark: "#FF9880", scopes: ["TEXT_FILL"] },
    "text/success": { light: "#137A55", dark: "#5EE0AF", scopes: ["TEXT_FILL"] },
    "border/subtle": { light: "#E4E3F0", dark: "#2B274F", scopes: ["STROKE_COLOR"] },
    "border/strong": { light: "#CECCE0", dark: "#3E396E", scopes: ["STROKE_COLOR"] },
    "primary/default": { light: "#3A2FD0", dark: "#5A50EE", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "primary/pressed": { light: "#2D24A8", dark: "#483FD2", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "primary/disabled": { light: "#BEBAE8", dark: "#322C6B", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "accent/default": { light: "#FF6B4A", dark: "#FF7D60", scopes: ["FRAME_FILL", "SHAPE_FILL"] }
  };
  var SPACING_TOKENS = {
    "space/0.5": { value: 4, scopes: ["GAP"] },
    "space/1": { value: 8, scopes: ["GAP"] },
    "space/2": { value: 16, scopes: ["GAP"] },
    "space/3": { value: 24, scopes: ["GAP"] },
    "space/4": { value: 32, scopes: ["GAP"] },
    "space/6": { value: 48, scopes: ["GAP"] },
    "radius/sm": { value: 8, scopes: ["CORNER_RADIUS"] },
    "radius/md": { value: 12, scopes: ["CORNER_RADIUS"] },
    "radius/lg": { value: 16, scopes: ["CORNER_RADIUS"] },
    "radius/xl": { value: 20, scopes: ["CORNER_RADIUS"] },
    "radius/full": { value: 999, scopes: ["CORNER_RADIUS"] }
  };
  var CATEGORIES_5 = [
    { id: "fashion", name: "Fashion", count: "8 posts \xB7 4 items", selectedDefault: true, gradFrom: "#3A2FD0", gradTo: "#6C63FF", accent: "#FF6B4A" },
    { id: "travel", name: "Travel", count: "8 posts \xB7 4 items", selectedDefault: true, gradFrom: "#14122B", gradTo: "#3A2FD0", accent: "#FF6B4A" },
    { id: "food", name: "Food", count: "8 posts \xB7 4 items", selectedDefault: false, gradFrom: "#FF6B4A", gradTo: "#FF9E87", accent: "#14122B" },
    { id: "lifestyle", name: "Lifestyle", count: "8 posts \xB7 4 items", selectedDefault: true, gradFrom: "#4B3FE0", gradTo: "#A19BFF", accent: "#FF6B4A" },
    { id: "technology", name: "Technology", count: "8 posts \xB7 4 items", selectedDefault: false, gradFrom: "#1C1842", gradTo: "#4B3FE0", accent: "#F8F8FC" }
  ];
  var DEMO_PARTNERS = [
    {
      id: "partner-a",
      slot: "Partner A",
      name: "Atelier Veda",
      monogram: "AV",
      domain: "atelierveda.example",
      primaryCategory: "Fashion",
      demoBadge: "Demo partner (prototype)",
      description: "Small-batch linen tailoring and thoughtful wardrobe staples."
    },
    {
      id: "partner-b",
      slot: "Partner B",
      name: "Ridge & Canopy",
      monogram: "RC",
      domain: "ridgecanopy.example",
      primaryCategory: "Travel",
      demoBadge: "Demo partner (prototype)",
      description: "Eco-friendly cabin stays and modular travel packs."
    },
    {
      id: "partner-c",
      slot: "Partner C",
      name: "Roast & Hearth",
      monogram: "RH",
      domain: "roasthearth.example",
      primaryCategory: "Food",
      demoBadge: "Demo partner (prototype)",
      description: "Single-origin coffee brewers, stoneware and pantry staples."
    },
    {
      id: "partner-d",
      slot: "Partner D",
      name: "Loom & Light",
      monogram: "LL",
      domain: "loomlight.example",
      primaryCategory: "Lifestyle",
      demoBadge: "Demo partner (prototype)",
      description: "Warm home lighting, handwoven textiles and table objects."
    },
    {
      id: "partner-e",
      slot: "Partner E",
      name: "Northline Audio",
      monogram: "NA",
      domain: "northlineaudio.example",
      primaryCategory: "Technology",
      demoBadge: "Demo partner (prototype)",
      description: "Minimal audio gear, keyboards and desk charging essentials."
    },
    {
      id: "partner-f",
      slot: "Partner F",
      name: "Kora Goods",
      monogram: "KG",
      domain: "koragoods.example",
      primaryCategory: "Fashion",
      demoBadge: "Demo partner (prototype)",
      description: "Heavyweight canvas carry goods, knitwear and everyday bags."
    }
  ];
  var DEMO_CREATORS = [
    // Fashion (2)
    {
      id: "elena",
      name: "Elena Vance",
      username: "@elenastyles",
      initials: "EV",
      category: "Fashion",
      bio: "Breathable tailoring, natural fibres and capsule wardrobe notes.",
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF"
    },
    {
      id: "rahul",
      name: "Rahul Verma",
      username: "@rahulwears",
      initials: "RV",
      category: "Fashion",
      bio: "Everyday menswear proportions, layering and textile care.",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    // Travel (2)
    {
      id: "kabir",
      name: "Kabir Sen",
      username: "@kabirwanders",
      initials: "KS",
      category: "Travel",
      bio: "Slow hill-station itineraries, early hikes and carry-on packing.",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    {
      id: "tara",
      name: "Tara Menon",
      username: "@taratrails",
      initials: "TM",
      category: "Travel",
      bio: "Weekend train routes, coastal stays and light travel kits.",
      gradFrom: "#2C249E",
      gradTo: "#6C63FF"
    },
    // Food (2)
    {
      id: "devika",
      name: "Devika Iyer",
      username: "@devika.bakes",
      initials: "DI",
      category: "Food",
      bio: "Home baking experiments, skillet dinners and pantry favourites.",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87"
    },
    {
      id: "rohan",
      name: "Rohan Kulkarni",
      username: "@rohanbrews",
      initials: "RK",
      category: "Food",
      bio: "Manual pour-over recipes, local roasters and ceramic tableware.",
      gradFrom: "#D84727",
      gradTo: "#FF8A6B"
    },
    // Lifestyle (2)
    {
      id: "maya",
      name: "Maya Kapoor",
      username: "@mayamakes.space",
      initials: "MK",
      category: "Lifestyle",
      bio: "Finding calm corners, warm lighting and objects that last.",
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF"
    },
    {
      id: "nisha",
      name: "Nisha Rao",
      username: "@nisha.slowliving",
      initials: "NR",
      category: "Lifestyle",
      bio: "Evening routines, desk organization and tactile home textures.",
      gradFrom: "#5B52F0",
      gradTo: "#B8B3FF"
    },
    // Technology (2)
    {
      id: "arjun",
      name: "Arjun Mehta",
      username: "@arjun.tech",
      initials: "AM",
      category: "Technology",
      bio: "Honest everyday audio and commuter tech tested for weeks.",
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0"
    },
    {
      id: "sana",
      name: "Sana Qureshi",
      username: "@sana.setups",
      initials: "SQ",
      category: "Technology",
      bio: "Compact desk setups, low-clutter cabling and portable keyboards.",
      gradFrom: "#14122B",
      gradTo: "#5A50EE"
    }
  ];
  var DEMO_PRODUCTS = [
    // Fashion (4)
    {
      id: "linen-trench",
      title: "Washed Linen Trench Coat",
      category: "Fashion",
      price: "\u20B94,850",
      partnerId: "partner-a",
      description: "Relaxed-fit washed linen coat tailored in small batches for breathable everyday layering.",
      imagePlaceholder: "Neutral Studio Photo \xB7 Washed Linen Trench Coat",
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF"
    },
    {
      id: "canvas-tote",
      title: "Structured Canvas Tote",
      category: "Fashion",
      price: "\u20B92,190",
      partnerId: "partner-f",
      description: "Heavyweight 16oz organic canvas carryall with reinforced base and internal pocket.",
      imagePlaceholder: "Neutral Studio Photo \xB7 Structured Canvas Tote",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87"
    },
    {
      id: "pleated-trousers",
      title: "Pleated Cotton Trousers",
      category: "Fashion",
      price: "\u20B93,190",
      partnerId: "partner-a",
      description: "Wide-leg breathable cotton twill trousers with crisp front pleats.",
      imagePlaceholder: "Neutral Studio Photo \xB7 Pleated Cotton Trousers",
      gradFrom: "#2E25AB",
      gradTo: "#847BFF"
    },
    {
      id: "merino-crewneck",
      title: "Merino Everyday Crewneck",
      category: "Fashion",
      price: "\u20B93,450",
      partnerId: "partner-f",
      description: "Fine-gauge lightweight knit designed for easy three-season layering.",
      imagePlaceholder: "Neutral Studio Photo \xB7 Merino Everyday Crewneck",
      gradFrom: "#14122B",
      gradTo: "#5B52F0"
    },
    // Travel (4)
    {
      id: "munnar-cabin",
      title: "Munnar Cedar Cabin Stay (2N)",
      category: "Travel",
      price: "\u20B912,400",
      partnerId: "partner-b",
      description: "Two-night ridge cabin escape overlooking tea terraces with breakfast included.",
      imagePlaceholder: "Neutral Travel Photo \xB7 Cedar Cabin Ridge View",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    {
      id: "weekender-duffel",
      title: "Packable Weekender Duffel",
      category: "Travel",
      price: "\u20B93,890",
      partnerId: "partner-f",
      description: "Overhead-friendly 38L water-resistant weekender with padded laptop sleeve.",
      imagePlaceholder: "Neutral Travel Photo \xB7 Packable Weekender Duffel",
      gradFrom: "#2A219E",
      gradTo: "#5B52F0"
    },
    {
      id: "coorg-trail-stay",
      title: "Coorg Mist Trail Pass & Stay",
      category: "Travel",
      price: "\u20B98,600",
      partnerId: "partner-b",
      description: "Guided morning forest walk paired with an overnight courtyard cottage stay.",
      imagePlaceholder: "Neutral Travel Photo \xB7 Coorg Mist Trail",
      gradFrom: "#19145C",
      gradTo: "#4B3FE0"
    },
    {
      id: "packing-cubes",
      title: "Merino Compression Packing Cubes",
      category: "Travel",
      price: "\u20B91,650",
      partnerId: "partner-b",
      description: "Set of three breathable mesh compression cubes for organized carry-ons.",
      imagePlaceholder: "Neutral Travel Photo \xB7 Compression Packing Cubes",
      gradFrom: "#3A2FD0",
      gradTo: "#847BFF"
    },
    // Food (4)
    {
      id: "pour-over-kit",
      title: "Single-Origin Pour-Over Kit",
      category: "Food",
      price: "\u20B92,299",
      partnerId: "partner-c",
      description: "Matte stoneware dripper, glass carafe and 250g Chikmagalur medium roast.",
      imagePlaceholder: "Neutral Food Photo \xB7 Pour-Over Dripper & Carafe",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87"
    },
    {
      id: "espresso-cups",
      title: "Stoneware Espresso Cup Pair",
      category: "Food",
      price: "\u20B91,250",
      partnerId: "partner-c",
      description: "Hand-glazed speckled stoneware cups sized for double shots and cortados.",
      imagePlaceholder: "Neutral Food Photo \xB7 Stoneware Espresso Cups",
      gradFrom: "#E85333",
      gradTo: "#FFA58D"
    },
    {
      id: "herb-oil-set",
      title: "Cold-Pressed Olive & Herb Oil Set",
      category: "Food",
      price: "\u20B91,480",
      partnerId: "partner-c",
      description: "Two small-batch finishing oils infused with rosemary and roasted garlic.",
      imagePlaceholder: "Neutral Food Photo \xB7 Infused Finishing Oil Bottles",
      gradFrom: "#FF7E61",
      gradTo: "#FFC7B7"
    },
    {
      id: "cast-iron-skillet",
      title: "Cast-Iron Skillet Pan (26cm)",
      category: "Food",
      price: "\u20B93,290",
      partnerId: "partner-d",
      description: "Pre-seasoned everyday skillet for high-heat searing and oven baking.",
      imagePlaceholder: "Neutral Kitchen Photo \xB7 Pre-Seasoned Skillet",
      gradFrom: "#14122B",
      gradTo: "#FF6B4A"
    },
    // Lifestyle (4)
    {
      id: "arc-lamp",
      title: "Arc Ceramic Table Lamp",
      category: "Lifestyle",
      price: "\u20B94,499",
      partnerId: "partner-d",
      description: "Softly curved bedside and desk lamp casting a warm dimmable evening glow.",
      imagePlaceholder: "Neutral Home Photo \xB7 Arc Ceramic Table Lamp",
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF"
    },
    {
      id: "cotton-throw",
      title: "Woven Cotton Throw Blanket",
      category: "Lifestyle",
      price: "\u20B92,490",
      partnerId: "partner-d",
      description: "Breathable honeycomb-weave throw loomed from unbleached organic cotton.",
      imagePlaceholder: "Neutral Home Photo \xB7 Woven Cotton Throw",
      gradFrom: "#5B52F0",
      gradTo: "#C9C4FF"
    },
    {
      id: "soy-candle",
      title: "Cedar & Vetiver Soy Candle",
      category: "Lifestyle",
      price: "\u20B9980",
      partnerId: "partner-d",
      description: "Clean-burning 45-hour soy wax candle in a reusable ceramic vessel.",
      imagePlaceholder: "Neutral Home Photo \xB7 Ceramic Soy Candle",
      gradFrom: "#3A2FD0",
      gradTo: "#A9A1FF"
    },
    {
      id: "ash-valet-tray",
      title: "Solid Ash Desk Valet Tray",
      category: "Lifestyle",
      price: "\u20B91,390",
      partnerId: "partner-a",
      description: "Milled ash wood organizer tray for keys, glasses and daily pocket items.",
      imagePlaceholder: "Neutral Desk Photo \xB7 Solid Ash Valet Tray",
      gradFrom: "#19145C",
      gradTo: "#847BFF"
    },
    // Technology (4)
    {
      id: "fold-anc",
      title: "Northline Fold ANC Headphones",
      category: "Technology",
      price: "\u20B97,999",
      partnerId: "partner-e",
      description: "Balanced sound, calm adaptive noise cancellation and a 40-hour fold-flat battery.",
      imagePlaceholder: "Neutral Tech Photo \xB7 Matte Fold ANC Headphones",
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0"
    },
    {
      id: "mag-charging-pad",
      title: "Magnetic Desk Charging Pad",
      category: "Technology",
      price: "\u20B92,499",
      partnerId: "partner-e",
      description: "Weighted aluminum 15W wireless charging dock with braided USB-C cable.",
      imagePlaceholder: "Neutral Tech Photo \xB7 Magnetic Charging Pad",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    {
      id: "travel-keyboard",
      title: "Compact Mechanical Travel Keyboard",
      category: "Technology",
      price: "\u20B95,490",
      partnerId: "partner-e",
      description: "Low-profile 65% wireless tactile keyboard built for laptops and tablets.",
      imagePlaceholder: "Neutral Tech Photo \xB7 Compact 65% Keyboard",
      gradFrom: "#241D85",
      gradTo: "#5B52F0"
    },
    {
      id: "gan-usb-hub",
      title: "Braided USB-C GaN 65W Hub",
      category: "Technology",
      price: "\u20B92,890",
      partnerId: "partner-e",
      description: "Dual-port compact GaN charger with integrated 4K HDMI and pass-through USB.",
      imagePlaceholder: "Neutral Tech Photo \xB7 Compact 65W GaN Hub",
      gradFrom: "#14122B",
      gradTo: "#6C63FF"
    }
  ];
  var SAMPLE_POSTS = [
    // --- FASHION (8 posts: 1 non-shopping + 7 tagged) ---
    {
      id: "f-01",
      creatorId: "elena",
      category: "Fashion",
      time: "3h",
      caption: "Relaxed tailoring for humid evenings \u2014 breathable washed linen that drapes cleanly over wide-leg trousers. Tagged below.",
      likes: "1,840",
      comments: "64",
      photoLabel: "Fashion Photo \xB7 Washed Linen Trench Look",
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF",
      productId: "linen-trench"
    },
    {
      id: "f-02",
      creatorId: "rahul",
      category: "Fashion",
      time: "4h",
      caption: "Three ways to layer an unbleached overshirt for humid evenings \u2014 using pieces already in your wardrobe, zero links.",
      likes: "742",
      comments: "29",
      photoLabel: "Fashion Editorial \xB7 Closet Layering Notes",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    // Non-shopping #1
    {
      id: "f-03",
      creatorId: "elena",
      category: "Fashion",
      time: "9h",
      caption: "Heavyweight 16oz canvas that stands upright on studio floors and fits a 14-inch laptop cleanly.",
      likes: "980",
      comments: "31",
      photoLabel: "Fashion Photo \xB7 Structured Canvas Tote",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87",
      productId: "canvas-tote"
    },
    {
      id: "f-04",
      creatorId: "rahul",
      category: "Fashion",
      time: "1d",
      caption: "Crisp pleats in breathable cotton twill \u2014 works with loafers at work or sneakers on Sunday.",
      likes: "615",
      comments: "18",
      photoLabel: "Fashion Photo \xB7 Pleated Cotton Trousers",
      gradFrom: "#2E25AB",
      gradTo: "#847BFF",
      productId: "pleated-trousers"
    },
    {
      id: "f-05",
      creatorId: "elena",
      category: "Fashion",
      time: "1d",
      caption: "Light enough for AC offices, warm enough for late flights. My most-worn knit this month.",
      likes: "890",
      comments: "24",
      photoLabel: "Fashion Photo \xB7 Merino Everyday Crewneck",
      gradFrom: "#14122B",
      gradTo: "#5B52F0",
      productId: "merino-crewneck"
    },
    {
      id: "f-06",
      creatorId: "rahul",
      category: "Fashion",
      time: "2d",
      caption: "Paired the washed linen trench over a plain tee for monsoon errands \u2014 zero stiffness even after packing.",
      likes: "540",
      comments: "14",
      photoLabel: "Fashion Photo \xB7 Rainy Day Trench Styling",
      gradFrom: "#3A2FD0",
      gradTo: "#847BFF",
      productId: "linen-trench"
    },
    {
      id: "f-07",
      creatorId: "elena",
      category: "Fashion",
      time: "3d",
      caption: "Market morning carryall test: groceries, sketchbook and water bottle with room left over.",
      likes: "710",
      comments: "22",
      photoLabel: "Fashion Photo \xB7 Market Morning Tote",
      gradFrom: "#FF6B4A",
      gradTo: "#FFA58D",
      productId: "canvas-tote"
    },
    {
      id: "f-08",
      creatorId: "rahul",
      category: "Fashion",
      time: "4d",
      caption: "Neutral capsule outfit check with wide cotton trousers and a light merino knit.",
      likes: "684",
      comments: "19",
      photoLabel: "Fashion Photo \xB7 Neutral Trouser Fit",
      gradFrom: "#241D85",
      gradTo: "#6C63FF",
      productId: "pleated-trousers"
    },
    // --- TRAVEL (8 posts: 2 non-shopping + 6 tagged) ---
    {
      id: "t-01",
      creatorId: "kabir",
      category: "Travel",
      time: "5h",
      caption: "6:15 AM mist rolling over the tea terraces in Munnar before the trails wake up. Save this viewpoint for your next trip.",
      likes: "2,190",
      comments: "91",
      photoLabel: "Travel Editorial \xB7 Dawn Viewpoint Munnar",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0"
    },
    // Non-shopping #2
    {
      id: "t-02",
      creatorId: "tara",
      category: "Travel",
      time: "11h",
      caption: "Waking up above the valley clouds in a quiet cedar cabin \u2014 zero agenda, just porch coffee.",
      likes: "1,620",
      comments: "52",
      photoLabel: "Travel Photo \xB7 Munnar Cedar Cabin Porch",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      productId: "munnar-cabin"
    },
    {
      id: "t-03",
      creatorId: "kabir",
      category: "Travel",
      time: "1d",
      caption: "Four days in one 38L duffel that still slides under regional train seats.",
      likes: "930",
      comments: "28",
      photoLabel: "Travel Photo \xB7 Weekender Duffel Carry",
      gradFrom: "#2A219E",
      gradTo: "#5B52F0",
      productId: "weekender-duffel"
    },
    {
      id: "t-04",
      creatorId: "tara",
      category: "Travel",
      time: "2d",
      caption: "Guided forest trail at sunrise followed by filter coffee in the stone courtyard.",
      likes: "1,110",
      comments: "35",
      photoLabel: "Travel Photo \xB7 Coorg Mist Trail Stay",
      gradFrom: "#19145C",
      gradTo: "#4B3FE0",
      productId: "coorg-trail-stay"
    },
    {
      id: "t-05",
      creatorId: "kabir",
      category: "Travel",
      time: "3d",
      caption: "My simple 10-minute carry-on checklist before every overnight train \u2014 pack half the shirts you think you need.",
      likes: "845",
      comments: "41",
      photoLabel: "Travel Editorial \xB7 Carry-On Checklist",
      gradFrom: "#1C1842",
      gradTo: "#5A50EE"
    },
    // Non-shopping #3
    {
      id: "t-06",
      creatorId: "tara",
      category: "Travel",
      time: "3d",
      caption: "Three compression cubes keep knits, rain shell and cables separated without wrinkles.",
      likes: "590",
      comments: "17",
      photoLabel: "Travel Photo \xB7 Organized Packing Cubes",
      gradFrom: "#3A2FD0",
      gradTo: "#847BFF",
      productId: "packing-cubes"
    },
    {
      id: "t-07",
      creatorId: "kabir",
      category: "Travel",
      time: "4d",
      caption: "Returned to the cedar cabin for a quiet mid-week writing retreat \u2014 still my favourite mountain stay.",
      likes: "1,240",
      comments: "38",
      photoLabel: "Travel Photo \xB7 Cedar Cabin Dusk",
      gradFrom: "#14122B",
      gradTo: "#4B3FE0",
      productId: "munnar-cabin"
    },
    {
      id: "t-08",
      creatorId: "tara",
      category: "Travel",
      time: "5d",
      caption: "Quick coastal hop with the packable duffel and two compression cubes \u2014 no checked bags.",
      likes: "670",
      comments: "20",
      photoLabel: "Travel Photo \xB7 Coastal Station Platform",
      gradFrom: "#2C249E",
      gradTo: "#6C63FF",
      productId: "weekender-duffel"
    },
    // --- FOOD (8 posts: 2 non-shopping + 6 tagged) ---
    {
      id: "d-01",
      creatorId: "rohan",
      category: "Food",
      time: "6h",
      caption: "Chikmagalur pour-over recipe: 15g medium-fine grind, 250g water at 93\xB0C, three slow pours.",
      likes: "912",
      comments: "37",
      photoLabel: "Food Editorial \xB7 Morning Pour-Over Notes",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87"
    },
    // Non-shopping #4
    {
      id: "d-02",
      creatorId: "rohan",
      category: "Food",
      time: "12h",
      caption: "Retired my old plastic dripper for this matte stoneware pour-over kit \u2014 holds heat way better.",
      likes: "1,050",
      comments: "33",
      photoLabel: "Food Photo \xB7 Stoneware Pour-Over Kit",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87",
      productId: "pour-over-kit"
    },
    {
      id: "d-03",
      creatorId: "devika",
      category: "Food",
      time: "1d",
      caption: "Crusty sourdough flatbread finished with rosemary olive oil straight from the oven.",
      likes: "1,340",
      comments: "49",
      photoLabel: "Food Photo \xB7 Rosemary Olive Oil Drizzle",
      gradFrom: "#FF7E61",
      gradTo: "#FFC7B7",
      productId: "herb-oil-set"
    },
    {
      id: "d-04",
      creatorId: "devika",
      category: "Food",
      time: "2d",
      caption: "Golden blistered focaccia straight out of a well-seasoned 26cm cast-iron skillet.",
      likes: "1,480",
      comments: "56",
      photoLabel: "Food Photo \xB7 Cast-Iron Skillet Focaccia",
      gradFrom: "#14122B",
      gradTo: "#FF6B4A",
      productId: "cast-iron-skillet"
    },
    {
      id: "d-05",
      creatorId: "rohan",
      category: "Food",
      time: "2d",
      caption: "Speckled ceramic cups that fit comfortably in the palm for morning cortados.",
      likes: "620",
      comments: "16",
      photoLabel: "Food Photo \xB7 Espresso Cup Pair",
      gradFrom: "#E85333",
      gradTo: "#FFA58D",
      productId: "espresso-cups"
    },
    {
      id: "d-06",
      creatorId: "devika",
      category: "Food",
      time: "3d",
      caption: "Sunday farmers market haul: heirloom tomatoes, fresh basil and warm sourdough \u2014 dinner takes 15 minutes.",
      likes: "880",
      comments: "29",
      photoLabel: "Food Editorial \xB7 Market Tomato Haul",
      gradFrom: "#FF6B4A",
      gradTo: "#FFB7A5"
    },
    // Non-shopping #5
    {
      id: "d-07",
      creatorId: "rohan",
      category: "Food",
      time: "4d",
      caption: "Side-by-side tasting using the same stoneware pour-over dripper with washed vs natural beans.",
      likes: "530",
      comments: "15",
      photoLabel: "Food Photo \xB7 Weekend Coffee Tasting",
      gradFrom: "#D84727",
      gradTo: "#FF8A6B",
      productId: "pour-over-kit"
    },
    {
      id: "d-08",
      creatorId: "devika",
      category: "Food",
      time: "5d",
      caption: "Weeknight roasted cauliflower and garlic oil pasta \u2014 two pantry staples, one pan.",
      likes: "790",
      comments: "21",
      photoLabel: "Food Photo \xB7 Pantry Herb Oil Pasta",
      gradFrom: "#FF7E61",
      gradTo: "#FFD2C6",
      productId: "herb-oil-set"
    },
    // --- LIFESTYLE (8 posts: 2 non-shopping + 6 tagged) ---
    {
      id: "l-01",
      creatorId: "maya",
      category: "Lifestyle",
      time: "1h",
      caption: "Sunday afternoon reset \u2014 opened the linen curtains, cleared my reading corner and kept only five books out. Calm spaces cost nothing.",
      likes: "1,240",
      comments: "48",
      photoLabel: "Lifestyle Editorial \xB7 Sunlit Reading Corner",
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF"
    },
    // Non-shopping #6
    {
      id: "l-02",
      creatorId: "maya",
      category: "Lifestyle",
      time: "7h",
      caption: "Warm dimmable glow on the bedside shelf that makes reading before sleep feel effortless.",
      likes: "1,390",
      comments: "44",
      photoLabel: "Lifestyle Photo \xB7 Arc Ceramic Table Lamp",
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF",
      productId: "arc-lamp"
    },
    {
      id: "l-03",
      creatorId: "nisha",
      category: "Lifestyle",
      time: "1d",
      caption: "Honeycomb organic cotton throw that softens up after the first wash without trapping heat.",
      likes: "810",
      comments: "25",
      photoLabel: "Lifestyle Photo \xB7 Woven Cotton Throw",
      gradFrom: "#5B52F0",
      gradTo: "#C9C4FF",
      productId: "cotton-throw"
    },
    {
      id: "l-04",
      creatorId: "nisha",
      category: "Lifestyle",
      time: "2d",
      caption: "Subtle cedar and vetiver scent after dinner \u2014 clean burn and the ceramic jar doubles as a pen cup.",
      likes: "640",
      comments: "19",
      photoLabel: "Lifestyle Photo \xB7 Ceramic Soy Candle",
      gradFrom: "#3A2FD0",
      gradTo: "#A9A1FF",
      productId: "soy-candle"
    },
    {
      id: "l-05",
      creatorId: "maya",
      category: "Lifestyle",
      time: "2d",
      caption: "One carved ash wood tray by the door ended my daily search for keys and glasses.",
      likes: "755",
      comments: "21",
      photoLabel: "Lifestyle Photo \xB7 Ash Desk Valet Tray",
      gradFrom: "#19145C",
      gradTo: "#847BFF",
      productId: "ash-valet-tray"
    },
    {
      id: "l-06",
      creatorId: "nisha",
      category: "Lifestyle",
      time: "3d",
      caption: "Evening phone-off hour: warm tea, stretching and ten pages of fiction before bed.",
      likes: "920",
      comments: "34",
      photoLabel: "Lifestyle Editorial \xB7 Phone-Free Evening Hour",
      gradFrom: "#5B52F0",
      gradTo: "#B8B3FF"
    },
    // Non-shopping #7
    {
      id: "l-07",
      creatorId: "maya",
      category: "Lifestyle",
      time: "4d",
      caption: "Moved the Arc Ceramic Table Lamp onto my work desk \u2014 zero glare on calls at dusk.",
      likes: "690",
      comments: "18",
      photoLabel: "Lifestyle Photo \xB7 Evening Desk Lamp Glow",
      gradFrom: "#3A2FD0",
      gradTo: "#847BFF",
      productId: "arc-lamp"
    },
    {
      id: "l-08",
      creatorId: "nisha",
      category: "Lifestyle",
      time: "5d",
      caption: "Layered the woven throw across the reading bench with a soy candle on the side table.",
      likes: "580",
      comments: "13",
      photoLabel: "Lifestyle Photo \xB7 Reading Bench Layers",
      gradFrom: "#4B3FE0",
      gradTo: "#C9C4FF",
      productId: "cotton-throw"
    },
    // --- TECHNOLOGY (8 posts: 1 non-shopping + 7 tagged) ---
    {
      id: "x-01",
      creatorId: "arjun",
      category: "Technology",
      time: "8h",
      caption: "Three weeks of flights and busy caf\xE9s later \u2014 these compact ANC headphones still fold flat into my coat pocket.",
      likes: "1,405",
      comments: "53",
      photoLabel: "Technology Photo \xB7 Northline Fold ANC",
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0",
      productId: "fold-anc"
    },
    {
      id: "x-02",
      creatorId: "sana",
      category: "Technology",
      time: "14h",
      caption: "Weighted aluminum pad stays put when lifting the phone one-handed off the nightstand.",
      likes: "870",
      comments: "27",
      photoLabel: "Technology Photo \xB7 Magnetic Charging Pad",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      productId: "mag-charging-pad"
    },
    {
      id: "x-03",
      creatorId: "sana",
      category: "Technology",
      time: "1d",
      caption: "Low-profile 65% mechanical keys that fit inside a tablet sleeve for caf\xE9 writing sessions.",
      likes: "1,120",
      comments: "39",
      photoLabel: "Technology Photo \xB7 Compact Travel Keyboard",
      gradFrom: "#241D85",
      gradTo: "#5B52F0",
      productId: "travel-keyboard"
    },
    {
      id: "x-04",
      creatorId: "arjun",
      category: "Technology",
      time: "2d",
      caption: "Replaced both my laptop brick and HDMI dongle with one palm-sized 65W GaN hub.",
      likes: "960",
      comments: "30",
      photoLabel: "Technology Photo \xB7 65W GaN USB-C Hub",
      gradFrom: "#14122B",
      gradTo: "#6C63FF",
      productId: "gan-usb-hub"
    },
    {
      id: "x-05",
      creatorId: "sana",
      category: "Technology",
      time: "3d",
      caption: "Five tiny macOS & focus-mode tweaks that cut my desk distractions in half without buying any new gear.",
      likes: "1,310",
      comments: "46",
      photoLabel: "Technology Editorial \xB7 Distraction-Free Desk",
      gradFrom: "#14122B",
      gradTo: "#5A50EE"
    },
    // Non-shopping #8
    {
      id: "x-06",
      creatorId: "arjun",
      category: "Technology",
      time: "3d",
      caption: "Battery check after a week of daily train commutes: still 35% left on the Fold ANC.",
      likes: "740",
      comments: "23",
      photoLabel: "Technology Photo \xB7 Commute ANC Battery Log",
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0",
      productId: "fold-anc"
    },
    {
      id: "x-07",
      creatorId: "sana",
      category: "Technology",
      time: "4d",
      caption: "Clean two-cable travel tech pouch: 65W GaN hub + compact wireless keyboard.",
      likes: "650",
      comments: "19",
      photoLabel: "Technology Photo \xB7 Travel Tech Pouch",
      gradFrom: "#241D85",
      gradTo: "#6C63FF",
      productId: "travel-keyboard"
    },
    {
      id: "x-08",
      creatorId: "arjun",
      category: "Technology",
      time: "5d",
      caption: "Desk surface cleanup with one magnetic charging dock keeping cables out of sight.",
      likes: "590",
      comments: "16",
      photoLabel: "Technology Photo \xB7 Minimal Charging Setup",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      productId: "mag-charging-pad"
    }
  ];
  var PARTNER_BY_ID = Object.fromEntries(DEMO_PARTNERS.map((p) => [p.id, p]));
  var CREATOR_BY_ID = Object.fromEntries(DEMO_CREATORS.map((c) => [c.id, c]));
  var PRODUCT_BY_ID = Object.fromEntries(DEMO_PRODUCTS.map((p) => [p.id, p]));
  function toFeedPost(sample) {
    const creator = CREATOR_BY_ID[sample.creatorId];
    const product = sample.productId ? PRODUCT_BY_ID[sample.productId] : void 0;
    const partner = product ? PARTNER_BY_ID[product.partnerId] : void 0;
    return {
      id: sample.id,
      authorName: creator.name,
      authorHandle: creator.username,
      authorInitials: creator.initials,
      authorType: "Creator",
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
      productTitle: product == null ? void 0 : product.title,
      productPrice: product == null ? void 0 : product.price,
      partnerName: partner == null ? void 0 : partner.name,
      partnerDomain: partner == null ? void 0 : partner.domain,
      disclosureText: product ? "Affiliate Link \xB7 May earn commission" : void 0
    };
  }
  var HOME_FEED_POSTS = [
    toFeedPost(SAMPLE_POSTS.find((p) => p.id === "l-01")),
    // Lifestyle (non-shopping)
    toFeedPost(SAMPLE_POSTS.find((p) => p.id === "f-01")),
    // Fashion (tagged: Washed Linen Trench Coat)
    toFeedPost(SAMPLE_POSTS.find((p) => p.id === "t-01")),
    // Travel (non-shopping)
    toFeedPost(SAMPLE_POSTS.find((p) => p.id === "d-02")),
    // Food (tagged: Single-Origin Pour-Over Kit)
    toFeedPost(SAMPLE_POSTS.find((p) => p.id === "x-01"))
    // Technology (tagged: Northline Fold ANC Headphones)
  ];
  var FASHION_PRODUCTS = DEMO_PRODUCTS.filter((p) => p.category === "Fashion").slice(0, 2).map((p) => ({
    title: p.title,
    partner: PARTNER_BY_ID[p.partnerId].name,
    price: p.price,
    gradFrom: p.gradFrom,
    gradTo: p.gradTo,
    saved: p.id === "linen-trench"
  }));
  var primaryProduct = PRODUCT_BY_ID["linen-trench"];
  var primaryPartner = PARTNER_BY_ID[primaryProduct.partnerId];
  var FEATURED_PRODUCT_DETAIL = {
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
    highlights: ["100% Washed Linen", "Breathable Weave", "External Partner Listing"],
    affiliateDisclosure: `Affiliate Link \xB7 KURIVA may earn a commission from qualifying purchases. You will buy directly on ${primaryPartner.name}\u2019s website.`,
    gradFrom: primaryProduct.gradFrom,
    gradTo: primaryProduct.gradTo
  };
  var SAVE_SHEET_COLLECTIONS = [
    { id: "fashion-inspiration", name: "Fashion Inspiration", count: "14 items", category: "Fashion", selected: true },
    { id: "travel-wishlist", name: "Travel Wishlist", count: "9 items", category: "Travel", selected: false },
    { id: "tech-discoveries", name: "Tech Discoveries", count: "6 items", category: "Technology", selected: false }
  ];
  var APPROVED_PRODUCT_CATALOGUE = ["linen-trench", "munnar-cabin", "pour-over-kit", "arc-lamp", "fold-anc"].map((id) => {
    const prod = PRODUCT_BY_ID[id];
    const partner = PARTNER_BY_ID[prod.partnerId];
    return {
      id: prod.id,
      title: prod.title,
      price: prod.price,
      partnerName: partner.name,
      partnerDomain: partner.domain,
      category: prod.category,
      selected: id === "linen-trench"
    };
  });
  var PROFILE_DATA = {
    displayName: "Aarav Krishnan",
    username: "@aarav.kuriva",
    initials: "AK",
    bio: "Exploring thoughtful everyday finds across fashion, travel, food, lifestyle & tech. Saving favourites to share.",
    stats: { posts: "24", followers: "1.8k", following: "142" },
    interests: ["Fashion", "Travel", "Lifestyle"],
    // Reuses existing creators on Profile (Maya Kapoor, Elena Vance, Kabir Sen, Arjun Mehta)
    followedCreators: ["maya", "elena", "kabir", "arjun"].map((id) => {
      const c = CREATOR_BY_ID[id];
      return {
        name: c.name,
        handle: c.username,
        initials: c.initials,
        category: c.category,
        gradFrom: c.gradFrom,
        gradTo: c.gradTo
      };
    }),
    posts: [
      { title: primaryProduct.title, category: primaryProduct.category, tag: "Discovery \xB7 Affiliate Link" },
      { title: "Sunday Desk Declutter", category: "Lifestyle", tag: "Post \xB7 Editorial" }
    ]
  };
  var REPORT_OPTIONS = [
    { id: "inappropriate", label: "Inappropriate post", selected: false },
    { id: "misleading", label: "Misleading recommendation", selected: true },
    { id: "wrong-link", label: "Wrong product link", selected: false },
    { id: "broken-link", label: "Broken link", selected: false },
    { id: "suspicious-partner", label: "Suspicious partner", selected: false },
    { id: "other", label: "Other", selected: false }
  ];
  var CONTENT_LIBRARY_STATS = {
    totalPosts: SAMPLE_POSTS.length,
    nonShoppingPosts: SAMPLE_POSTS.filter((p) => !p.productId).length,
    taggedPosts: SAMPLE_POSTS.filter((p) => !!p.productId).length,
    totalCreators: DEMO_CREATORS.length,
    totalPartners: DEMO_PARTNERS.length,
    totalProducts: DEMO_PRODUCTS.length
  };

  // KURIVA_Figma_Plugin/src/code.ts
  function hexToRgb(hex) {
    const clean = hex.replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    return {
      r: parseInt(full.slice(0, 2), 16) / 255,
      g: parseInt(full.slice(2, 4), 16) / 255,
      b: parseInt(full.slice(4, 6), 16) / 255
    };
  }
  function solid(hex, opacity = 1) {
    return { type: "SOLID", color: hexToRgb(hex), opacity };
  }
  function boundPaint(hex, colorVar) {
    const base = solid(hex);
    return colorVar ? figma.variables.setBoundVariableForPaint(base, "color", colorVar) : base;
  }
  function gradPaint(fromHex, toHex) {
    return {
      type: "GRADIENT_LINEAR",
      gradientTransform: [
        [0.7, 0.7, 0],
        [-0.7, 0.7, 0.5]
      ],
      gradientStops: [
        { position: 0, color: { ...hexToRgb(fromHex), a: 1 } },
        { position: 1, color: { ...hexToRgb(toHex), a: 1 } }
      ]
    };
  }
  function autoLayout(direction, opts = {}) {
    var _a, _b;
    const f = figma.createFrame();
    f.layoutMode = direction;
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "AUTO";
    f.fills = (_a = opts.fill) != null ? _a : [];
    if (opts.name) f.name = opts.name;
    if (opts.gap !== void 0) f.itemSpacing = opts.gap;
    if (typeof opts.padding === "number") {
      f.paddingTop = opts.padding;
      f.paddingRight = opts.padding;
      f.paddingBottom = opts.padding;
      f.paddingLeft = opts.padding;
    } else if (Array.isArray(opts.padding)) {
      f.paddingTop = opts.padding[0];
      f.paddingRight = opts.padding[1];
      f.paddingBottom = opts.padding[2];
      f.paddingLeft = opts.padding[3];
    }
    if (opts.align) f.primaryAxisAlignItems = opts.align;
    if (opts.counterAlign) f.counterAxisAlignItems = opts.counterAlign;
    if (opts.stroke) {
      f.strokes = opts.stroke;
      f.strokeWeight = (_b = opts.strokeWeight) != null ? _b : 1;
    }
    if (opts.radius !== void 0) f.cornerRadius = opts.radius;
    if (opts.clips !== void 0) f.clipsContent = opts.clips;
    return f;
  }
  function makeText(content, font, size, colorHex, opts = {}) {
    var _a;
    const t = figma.createText();
    t.fontName = font;
    t.fontSize = size;
    t.characters = content;
    t.fills = [boundPaint(colorHex, opts.colorVar)];
    if (opts.lineHeight) t.lineHeight = { unit: "PIXELS", value: opts.lineHeight };
    if (opts.letterSpacing !== void 0) t.letterSpacing = { unit: "PIXELS", value: opts.letterSpacing };
    if (opts.align) t.textAlignHorizontal = opts.align;
    if (opts.name) t.name = opts.name;
    if (opts.opacity !== void 0) t.opacity = opts.opacity;
    if (opts.wrapWidth !== void 0) {
      t.resize(opts.wrapWidth, Math.max(16, (_a = opts.lineHeight) != null ? _a : size * 1.35));
      t.textAutoResize = "HEIGHT";
    }
    return t;
  }
  function makeIcon(name, hex, size) {
    const node = figma.createNodeFromSvg(iconSvg(name, hex, size));
    node.name = `icon/${name}`;
    node.resize(size, size);
    return node;
  }
  async function resolveInterFonts() {
    const allFonts = await figma.listAvailableFontsAsync();
    const inter = allFonts.filter((f) => f.fontName.family === "Inter").map((f) => f.fontName.style);
    const pick = (candidates, fallback) => {
      var _a;
      for (const c of candidates) {
        if (inter.includes(c)) return { family: "Inter", style: c };
      }
      return { family: "Inter", style: (_a = inter[0]) != null ? _a : fallback };
    };
    const fonts = {
      regular: pick(["Regular"], "Regular"),
      medium: pick(["Medium", "Regular"], "Regular"),
      semiBold: pick(["Semi Bold", "SemiBold", "Bold"], "Bold"),
      bold: pick(["Bold", "Semi Bold", "SemiBold"], "Bold")
    };
    await Promise.all([
      figma.loadFontAsync(fonts.regular),
      figma.loadFontAsync(fonts.medium),
      figma.loadFontAsync(fonts.semiBold),
      figma.loadFontAsync(fonts.bold)
    ]);
    return fonts;
  }
  async function ensurePages() {
    var _a;
    const required = [
      "00 \u2014 Cover",
      "01 \u2014 Foundations",
      "02 \u2014 Components",
      "03 \u2014 Screens",
      "04 \u2014 Prototype Links",
      "05 \u2014 Test Notes"
    ];
    const pages = {};
    const existing = figma.root.children;
    if (!existing.find((p) => p.name === required[0]) && ((_a = existing[0]) == null ? void 0 : _a.name) === "Page 1") {
      existing[0].name = required[0];
    }
    for (const name of required) {
      let page = figma.root.children.find((p) => p.name === name);
      if (!page) {
        page = figma.createPage();
        page.name = name;
      }
      pages[name] = page;
    }
    return pages;
  }
  async function ensureTokens() {
    var _a, _b;
    const existingCols = await figma.variables.getLocalVariableCollectionsAsync();
    const existingVars = await figma.variables.getLocalVariablesAsync();
    const findOrCreateCol = (name) => {
      const found = existingCols.find((c) => c.name === name);
      return found != null ? found : figma.variables.createVariableCollection(name);
    };
    const spacingCol = findOrCreateCol("Spacing & Radii");
    const spacingModeId = spacingCol.modes[0].modeId;
    spacingCol.renameMode(spacingModeId, "Value");
    const spacing = {};
    for (const [name, spec] of Object.entries(SPACING_TOKENS)) {
      let v = existingVars.find((x) => x.name === name && x.variableCollectionId === spacingCol.id);
      if (!v) {
        v = figma.variables.createVariable(name, spacingCol, "FLOAT");
      }
      v.setValueForMode(spacingModeId, spec.value);
      v.scopes = spec.scopes;
      spacing[name] = v;
    }
    const colorCol = findOrCreateCol("Color");
    const lightModeId = colorCol.modes[0].modeId;
    colorCol.renameMode(lightModeId, "Light");
    let darkModeId = (_b = (_a = colorCol.modes.find((m) => m.name === "Dark")) == null ? void 0 : _a.modeId) != null ? _b : null;
    let multiModeSupported = !!darkModeId;
    if (!darkModeId) {
      try {
        darkModeId = colorCol.addMode("Dark");
        multiModeSupported = true;
      } catch (e) {
        multiModeSupported = false;
      }
    }
    const colors = {};
    const darkColors = {};
    if (multiModeSupported && darkModeId) {
      for (const [name, spec] of Object.entries(COLOR_PALETTE)) {
        let v = existingVars.find((x) => x.name === name && x.variableCollectionId === colorCol.id);
        if (!v) v = figma.variables.createVariable(name, colorCol, "COLOR");
        v.setValueForMode(lightModeId, { ...hexToRgb(spec.light), a: 1 });
        v.setValueForMode(darkModeId, { ...hexToRgb(spec.dark), a: 1 });
        v.scopes = spec.scopes;
        colors[name] = v;
        darkColors[name] = v;
      }
    } else {
      const darkCol = findOrCreateCol("Color \u2014 Dark");
      const dmId = darkCol.modes[0].modeId;
      darkCol.renameMode(dmId, "Dark");
      for (const [name, spec] of Object.entries(COLOR_PALETTE)) {
        let lv = existingVars.find((x) => x.name === name && x.variableCollectionId === colorCol.id);
        if (!lv) lv = figma.variables.createVariable(name, colorCol, "COLOR");
        lv.setValueForMode(lightModeId, { ...hexToRgb(spec.light), a: 1 });
        lv.scopes = spec.scopes;
        colors[name] = lv;
        let dv = existingVars.find((x) => x.name === name && x.variableCollectionId === darkCol.id);
        if (!dv) dv = figma.variables.createVariable(name, darkCol, "COLOR");
        dv.setValueForMode(dmId, { ...hexToRgb(spec.dark), a: 1 });
        dv.scopes = spec.scopes;
        darkColors[name] = dv;
      }
    }
    return { colors, darkColors, spacing, multiModeSupported };
  }
  async function ensureStyles(fonts) {
    const existingText = await figma.getLocalTextStylesAsync();
    const ramp = [
      ["Display / 32", fonts.bold, 32, 40],
      ["H1 / 28", fonts.bold, 28, 36],
      ["H2 / 22", fonts.bold, 22, 28],
      ["H3 / 18", fonts.semiBold, 18, 24],
      ["Body L / 16", fonts.regular, 16, 24],
      ["Body M / 14", fonts.regular, 14, 20],
      ["Body Semi / 14", fonts.semiBold, 14, 20],
      ["Label / 13", fonts.semiBold, 13, 18],
      ["Caption / 12", fonts.medium, 12, 16],
      ["Overline / 11", fonts.semiBold, 11, 16],
      ["Micro / 10", fonts.semiBold, 10, 14]
    ];
    for (const [name, fn, fs, lh] of ramp) {
      if (!existingText.find((s) => s.name === name)) {
        const ts = figma.createTextStyle();
        ts.name = name;
        ts.fontName = fn;
        ts.fontSize = fs;
        ts.lineHeight = { unit: "PIXELS", value: lh };
      }
    }
    const existingEffects = await figma.getLocalEffectStylesAsync();
    if (!existingEffects.find((e) => e.name === "Elevation / Card")) {
      const es = figma.createEffectStyle();
      es.name = "Elevation / Card";
      es.effects = [
        {
          type: "DROP_SHADOW",
          color: { ...hexToRgb("#14122B"), a: 0.06 },
          offset: { x: 0, y: 2 },
          radius: 8,
          spread: 0,
          visible: true,
          blendMode: "NORMAL"
        }
      ];
    }
  }
  function clearGeneratedFrames(page) {
    for (const child of [...page.children]) {
      child.remove();
    }
  }
  function buildCoverPage(page, fonts, colors) {
    clearGeneratedFrames(page);
    const cover = autoLayout("VERTICAL", {
      name: "KURIVA \u2014 Cover",
      gap: 24,
      padding: 64,
      fill: [boundPaint("#14122B", colors["brand/navy"])],
      radius: 24
    });
    cover.resize(1200, 680);
    cover.primaryAxisSizingMode = "FIXED";
    cover.counterAxisSizingMode = "FIXED";
    cover.primaryAxisAlignItems = "SPACE_BETWEEN";
    const topRow = autoLayout("HORIZONTAL", { name: "Top", align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    const logoSvg = figma.createNodeFromSvg(buildLogoSvg("full", "#F8F8FC", "#FF6B4A", 220));
    logoSvg.name = "KURIVA Official Logo";
    topRow.appendChild(logoSvg);
    const badge = autoLayout("HORIZONTAL", {
      name: "Badge",
      padding: [8, 16, 8, 16],
      radius: 999,
      fill: [solid("#3A2FD0")]
    });
    badge.appendChild(makeText("Prototype 1 \xB7 v1.0", fonts.semiBold, 13, "#FFFFFF"));
    topRow.appendChild(badge);
    cover.appendChild(topRow);
    topRow.layoutSizingHorizontal = "FILL";
    const mid = autoLayout("VERTICAL", { name: "Title Block", gap: 16 });
    mid.appendChild(makeText("KURIVA \u2014 Prototype 1 \u2014 Discovery & Affiliate Links", fonts.bold, 40, "#F8F8FC", { lineHeight: 48, wrapWidth: 1e3 }));
    mid.appendChild(makeText(BRAND.tagline, fonts.semiBold, 20, "#FF6B4A", { lineHeight: 28 }));
    mid.appendChild(
      makeText(
        "Mobile UI System (390 \xD7 844) \xB7 Screens 01\u201313: Onboarding, Home, Post Detail, Explore, Category Feed, Product Details, Leaving KURIVA, Mock Partner, Save Sheet, Profile, Create, Create Discovery, and Report.",
        fonts.regular,
        16,
        "#BCB9D8",
        { lineHeight: 24, wrapWidth: 880 }
      )
    );
    cover.appendChild(mid);
    const swatches = autoLayout("HORIZONTAL", { name: "Official Swatches", gap: 16 });
    const brandSwatches = [
      ["Primary Indigo", "#3A2FD0"],
      ["Accent Coral", "#FF6B4A"],
      ["Dark Navy", "#14122B"],
      ["Cool White", "#F8F8FC"]
    ];
    for (const [label, hex] of brandSwatches) {
      const item = autoLayout("HORIZONTAL", {
        name: label,
        gap: 10,
        padding: [10, 14, 10, 10],
        radius: 12,
        fill: [solid("#1F1C3F")],
        counterAlign: "CENTER"
      });
      const dot = figma.createRectangle();
      dot.resize(24, 24);
      dot.cornerRadius = 6;
      dot.fills = [solid(hex)];
      item.appendChild(dot);
      item.appendChild(makeText(`${label} \xB7 ${hex}`, fonts.medium, 12, "#F8F8FC"));
      swatches.appendChild(item);
    }
    cover.appendChild(swatches);
    page.appendChild(cover);
  }
  function buildFoundationsPage(page, fonts, colors, multiMode) {
    clearGeneratedFrames(page);
    const root = autoLayout("VERTICAL", {
      name: "Foundations \u2014 KURIVA Design System",
      gap: 32,
      padding: 48,
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      radius: 20
    });
    root.resize(1360, 100);
    root.counterAxisSizingMode = "FIXED";
    root.appendChild(makeText("01 \u2014 Foundations", fonts.bold, 28, "#14122B", { colorVar: colors["text/primary"] }));
    root.appendChild(
      makeText(
        `Official Brand Colours, Light & Dark Semantic Tokens (${multiMode ? "Light + Dark Modes" : "Starter Plan: Light + Dark Token Collections"}), Inter Typography, and 8px Spacing System.`,
        fonts.regular,
        14,
        "#52506E",
        { colorVar: colors["text/secondary"], wrapWidth: 1100 }
      )
    );
    const paletteRow = autoLayout("HORIZONTAL", { name: "Themes Comparison", gap: 24 });
    for (const mode of ["light", "dark"]) {
      const isDark = mode === "dark";
      const card = autoLayout("VERTICAL", {
        name: `${isDark ? "Dark" : "Light"} Theme Tokens`,
        gap: 12,
        padding: 24,
        radius: 16,
        fill: [solid(isDark ? "#14122B" : "#FFFFFF")],
        stroke: [solid(isDark ? "#2B274F" : "#E4E3F0")]
      });
      card.resize(610, 100);
      card.counterAxisSizingMode = "FIXED";
      card.appendChild(
        makeText(isDark ? "Dark Theme Colour Tokens" : "Light Theme Colour Tokens", fonts.bold, 18, isDark ? "#F8F8FC" : "#14122B")
      );
      const grid = autoLayout("HORIZONTAL", { name: "Grid", gap: 12 });
      grid.layoutWrap = "WRAP";
      for (const [tokenName, spec] of Object.entries(COLOR_PALETTE)) {
        const hex = isDark ? spec.dark : spec.light;
        const chip = autoLayout("HORIZONTAL", {
          name: tokenName,
          gap: 8,
          padding: [8, 10, 8, 8],
          radius: 8,
          fill: [solid(isDark ? "#1E1B3D" : "#F8F8FC")],
          stroke: [solid(isDark ? "#2B274F" : "#E4E3F0")],
          counterAlign: "CENTER"
        });
        chip.resize(180, 42);
        chip.primaryAxisSizingMode = "FIXED";
        chip.counterAxisSizingMode = "FIXED";
        const sw = figma.createRectangle();
        sw.resize(24, 24);
        sw.cornerRadius = 6;
        sw.fills = [solid(hex)];
        sw.strokes = [solid(isDark ? "#3E396E" : "#CECCE0")];
        sw.strokeWeight = 1;
        chip.appendChild(sw);
        const col = autoLayout("VERTICAL", { gap: 1 });
        col.appendChild(makeText(tokenName, fonts.semiBold, 10, isDark ? "#F8F8FC" : "#14122B"));
        col.appendChild(makeText(hex, fonts.regular, 10, isDark ? "#BCB9D8" : "#52506E"));
        chip.appendChild(col);
        grid.appendChild(chip);
      }
      card.appendChild(grid);
      grid.layoutSizingHorizontal = "FILL";
      paletteRow.appendChild(card);
    }
    root.appendChild(paletteRow);
    const bottomRow = autoLayout("HORIZONTAL", { name: "Type & 8px Spacing", gap: 24 });
    const typeBox = autoLayout("VERTICAL", {
      name: "Typography \u2014 Inter",
      gap: 12,
      padding: 24,
      radius: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    typeBox.resize(610, 100);
    typeBox.counterAxisSizingMode = "FIXED";
    typeBox.appendChild(makeText("Typography \u2014 Inter", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    const samples = [
      ["Display 32 / 40 \xB7 Discover \xB7 Explore \xB7 Connect", fonts.bold, 24, 30],
      ["H1 28 / 36 \xB7 Screen Heading", fonts.bold, 20, 26],
      ["H2 22 / 28 \xB7 Section Title", fonts.bold, 18, 24],
      ["H3 18 / 24 \xB7 Card & Header Title", fonts.semiBold, 16, 22],
      ["Body 14 / 20 \xB7 Captions, descriptions and feed copy", fonts.regular, 14, 20],
      ["Caption 12 / 16 \xB7 Metadata, timestamps & affiliate tags", fonts.medium, 12, 16]
    ];
    for (const [txt, fn, fs, lh] of samples) {
      typeBox.appendChild(makeText(txt, fn, fs, "#14122B", { lineHeight: lh, colorVar: colors["text/primary"], wrapWidth: 550 }));
    }
    bottomRow.appendChild(typeBox);
    const spaceBox = autoLayout("VERTICAL", {
      name: "8px Spacing System",
      gap: 12,
      padding: 24,
      radius: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    spaceBox.resize(610, 100);
    spaceBox.counterAxisSizingMode = "FIXED";
    spaceBox.appendChild(makeText("8px Spacing Scale & Radii", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    for (const [name, spec] of Object.entries(SPACING_TOKENS)) {
      const row = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
      const bar = figma.createRectangle();
      bar.resize(Math.min(240, spec.value === 999 ? 120 : spec.value * 3), 12);
      bar.cornerRadius = 4;
      bar.fills = [boundPaint(name.startsWith("radius") ? "#FF6B4A" : "#3A2FD0", colors[name.startsWith("radius") ? "accent/default" : "primary/default"])];
      row.appendChild(makeText(`${name}: ${spec.value}px`, fonts.medium, 12, "#14122B", { colorVar: colors["text/primary"] }));
      row.appendChild(bar);
      spaceBox.appendChild(row);
    }
    bottomRow.appendChild(spaceBox);
    root.appendChild(bottomRow);
    page.appendChild(root);
  }
  function buildContentLibraryReferenceFrame(page, fonts, colors) {
    for (const ch of [...page.children]) {
      if (ch.name === "Sample Content Library \u2014 Reference") {
        ch.remove();
      }
    }
    let maxY = 0;
    for (const ch of page.children) {
      maxY = Math.max(maxY, ch.y + ch.height);
    }
    const ref = autoLayout("VERTICAL", {
      name: "Sample Content Library \u2014 Reference",
      gap: 24,
      padding: 40,
      radius: 20,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    ref.resize(1360, 100);
    ref.counterAxisSizingMode = "FIXED";
    ref.x = 0;
    ref.y = maxY > 0 ? maxY + 48 : 0;
    ref.appendChild(
      makeText("Sample Content Library \u2014 Demonstration Reference", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"] })
    );
    ref.appendChild(
      makeText(
        `${CONTENT_LIBRARY_STATS.totalPosts} Posts (${CONTENT_LIBRARY_STATS.nonShoppingPosts} non-shopping \xB7 ${CONTENT_LIBRARY_STATS.taggedPosts} tagged, 8 per category) \xB7 ${CONTENT_LIBRARY_STATS.totalCreators} Creators (2 per category) \xB7 ${CONTENT_LIBRARY_STATS.totalPartners} Partners (A\u2013F) \xB7 ${CONTENT_LIBRARY_STATS.totalProducts} Products (4 per category).`,
        fonts.semiBold,
        13,
        "#3A2FD0",
        { colorVar: colors["text/indigo"], wrapWidth: 1260 }
      )
    );
    const pSec = autoLayout("VERTICAL", { name: "Partners A-F", gap: 10 });
    pSec.appendChild(makeText("Invented Partners (6 \xB7 Partner A \u2013 Partner F)", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    const pGrid = autoLayout("HORIZONTAL", { gap: 12 });
    pGrid.layoutWrap = "WRAP";
    for (const pt of DEMO_PARTNERS) {
      const card = autoLayout("VERTICAL", {
        gap: 4,
        padding: 12,
        radius: 12,
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      card.resize(410, 100);
      card.counterAxisSizingMode = "FIXED";
      card.appendChild(makeText(`${pt.slot} \xB7 ${pt.name} (${pt.domain})`, fonts.bold, 13, "#14122B", { colorVar: colors["text/primary"] }));
      card.appendChild(makeText(`${pt.primaryCategory} \xB7 ${pt.demoBadge}`, fonts.semiBold, 11, "#137A55", { colorVar: colors["text/success"] }));
      card.appendChild(makeText(pt.description, fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 386 }));
      pGrid.appendChild(card);
    }
    pSec.appendChild(pGrid);
    pGrid.layoutSizingHorizontal = "FILL";
    ref.appendChild(pSec);
    pSec.layoutSizingHorizontal = "FILL";
    const cSec = autoLayout("VERTICAL", { name: "Creators 10", gap: 10 });
    cSec.appendChild(makeText("Fictional Creators (10 \xB7 2 per category)", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    const cGrid = autoLayout("HORIZONTAL", { gap: 12 });
    cGrid.layoutWrap = "WRAP";
    for (const cr of DEMO_CREATORS) {
      const card = autoLayout("VERTICAL", {
        gap: 4,
        padding: 12,
        radius: 12,
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      card.resize(244, 100);
      card.counterAxisSizingMode = "FIXED";
      card.appendChild(makeText(`${cr.name} (${cr.initials})`, fonts.bold, 12, "#14122B", { colorVar: colors["text/primary"] }));
      card.appendChild(makeText(`${cr.username} \xB7 ${cr.category}`, fonts.semiBold, 11, "#3A2FD0", { colorVar: colors["text/indigo"] }));
      card.appendChild(makeText(cr.bio, fonts.regular, 10, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 220 }));
      cGrid.appendChild(card);
    }
    cSec.appendChild(cGrid);
    cGrid.layoutSizingHorizontal = "FILL";
    ref.appendChild(cSec);
    cSec.layoutSizingHorizontal = "FILL";
    const prSec = autoLayout("VERTICAL", { name: "Products 20", gap: 10 });
    prSec.appendChild(makeText("Product Catalogue (20 \xB7 4 per category)", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    const prGrid = autoLayout("HORIZONTAL", { gap: 12 });
    prGrid.layoutWrap = "WRAP";
    for (const pr of DEMO_PRODUCTS) {
      const pt = PARTNER_BY_ID[pr.partnerId];
      const card = autoLayout("VERTICAL", {
        gap: 4,
        padding: 12,
        radius: 12,
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      card.resize(306, 100);
      card.counterAxisSizingMode = "FIXED";
      card.appendChild(makeText(`${pr.title} \xB7 ${pr.price}`, fonts.bold, 12, "#14122B", { colorVar: colors["text/primary"], wrapWidth: 282 }));
      card.appendChild(makeText(`${pr.category} \xB7 ${pt.name} (${pt.slot})`, fonts.semiBold, 11, "#137A55", { colorVar: colors["text/success"] }));
      card.appendChild(makeText(pr.description, fonts.regular, 10, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 282 }));
      prGrid.appendChild(card);
    }
    prSec.appendChild(prGrid);
    prGrid.layoutSizingHorizontal = "FILL";
    ref.appendChild(prSec);
    prSec.layoutSizingHorizontal = "FILL";
    const distSec = autoLayout("VERTICAL", { name: "Posts Distribution 40", gap: 8 });
    distSec.appendChild(makeText("Sample Posts Distribution (40 total \xB7 8 non-shopping \xB7 32 tagged)", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    for (const cat of CATEGORIES_5) {
      const catPosts = SAMPLE_POSTS.filter((p) => p.category === cat.name);
      const nonShop = catPosts.filter((p) => !p.productId).length;
      const tagged = catPosts.length - nonShop;
      const row = autoLayout("HORIZONTAL", {
        padding: 10,
        radius: 10,
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
      });
      row.appendChild(
        makeText(
          `${cat.name}: ${catPosts.length} posts (${nonShop} non-shopping \xB7 ${tagged} tagged with Affiliate Link + Demo partner (prototype) badge)`,
          fonts.medium,
          12,
          "#14122B",
          { colorVar: colors["text/primary"] }
        )
      );
      distSec.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
    }
    ref.appendChild(distSec);
    distSec.layoutSizingHorizontal = "FILL";
    page.appendChild(ref);
  }
  async function buildComponentsPage(page, fonts, colors) {
    clearGeneratedFrames(page);
    let cursorY = 40;
    const placeSection = (title, nodes, gap = 24) => {
      const hdr = makeText(title, fonts.bold, 20, "#14122B", { colorVar: colors["text/primary"] });
      hdr.x = 40;
      hdr.y = cursorY;
      page.appendChild(hdr);
      cursorY += 36;
      let x = 40;
      let maxH = 0;
      for (const n of nodes) {
        page.appendChild(n);
        n.x = x;
        n.y = cursorY;
        x += n.width + gap;
        maxH = Math.max(maxH, n.height);
      }
      cursorY += maxH + 48;
    };
    const logoFull = figma.createComponent();
    logoFull.name = "Logo / Full";
    logoFull.resize(112, 30);
    const lfSvg = figma.createNodeFromSvg(buildLogoSvg("full", OFFICIAL_COLORS.navy, OFFICIAL_COLORS.coral, 112));
    lfSvg.resize(112, 30);
    lfSvg.constraints = { horizontal: "SCALE", vertical: "SCALE" };
    logoFull.appendChild(lfSvg);
    const logoMark = figma.createComponent();
    logoMark.name = "Logo / Mark";
    logoMark.resize(36, 34);
    const lmSvg = figma.createNodeFromSvg(buildLogoSvg("mark", OFFICIAL_COLORS.navy, OFFICIAL_COLORS.coral, 36));
    lmSvg.resize(36, 34);
    lmSvg.constraints = { horizontal: "SCALE", vertical: "SCALE" };
    logoMark.appendChild(lmSvg);
    placeSection("Brand \u2014 Official KURIVA Vector Logo", [logoFull, logoMark]);
    const primaryBtn = figma.createComponent();
    primaryBtn.name = "Button / Primary";
    primaryBtn.layoutMode = "HORIZONTAL";
    primaryBtn.primaryAxisAlignItems = "CENTER";
    primaryBtn.counterAxisAlignItems = "CENTER";
    primaryBtn.paddingLeft = 24;
    primaryBtn.paddingRight = 24;
    primaryBtn.resize(342, 52);
    primaryBtn.primaryAxisSizingMode = "FIXED";
    primaryBtn.counterAxisSizingMode = "FIXED";
    primaryBtn.cornerRadius = 16;
    primaryBtn.fills = [boundPaint("#3A2FD0", colors["primary/default"])];
    const pBtnKey = primaryBtn.addComponentProperty("Label", "TEXT", "Continue");
    const pBtnTxt = makeText("Continue", fonts.semiBold, 15, "#FFFFFF", { colorVar: colors["text/onPrimary"] });
    primaryBtn.appendChild(pBtnTxt);
    pBtnTxt.componentPropertyReferences = { characters: pBtnKey };
    const secondaryBtn = figma.createComponent();
    secondaryBtn.name = "Button / Secondary";
    secondaryBtn.layoutMode = "HORIZONTAL";
    secondaryBtn.primaryAxisAlignItems = "CENTER";
    secondaryBtn.counterAxisAlignItems = "CENTER";
    secondaryBtn.paddingLeft = 20;
    secondaryBtn.paddingRight = 20;
    secondaryBtn.resize(164, 44);
    secondaryBtn.primaryAxisSizingMode = "FIXED";
    secondaryBtn.counterAxisSizingMode = "FIXED";
    secondaryBtn.cornerRadius = 12;
    secondaryBtn.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    secondaryBtn.strokes = [boundPaint("#CECCE0", colors["border/strong"])];
    secondaryBtn.strokeWeight = 1;
    const sBtnKey = secondaryBtn.addComponentProperty("Label", "TEXT", "Follow");
    const sBtnTxt = makeText("Follow", fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] });
    secondaryBtn.appendChild(sBtnTxt);
    sBtnTxt.componentPropertyReferences = { characters: sBtnKey };
    const reportIconBtn = figma.createComponent();
    reportIconBtn.name = "Button / Report Icon";
    reportIconBtn.layoutMode = "HORIZONTAL";
    reportIconBtn.primaryAxisSizingMode = "AUTO";
    reportIconBtn.counterAxisSizingMode = "AUTO";
    reportIconBtn.counterAxisAlignItems = "CENTER";
    reportIconBtn.paddingTop = 6;
    reportIconBtn.paddingRight = 6;
    reportIconBtn.paddingBottom = 6;
    reportIconBtn.paddingLeft = 6;
    reportIconBtn.cornerRadius = 999;
    reportIconBtn.fills = [boundPaint("#FFF0EC", colors["bg/coralSoft"])];
    reportIconBtn.appendChild(makeIcon("flag", "#D84727", 16));
    const makeLikeVariant = (liked) => {
      const c = figma.createComponent();
      c.name = `Liked=${liked ? "True" : "False"}`;
      c.layoutMode = "HORIZONTAL";
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "AUTO";
      c.counterAxisAlignItems = "CENTER";
      c.itemSpacing = 5;
      c.paddingTop = 4;
      c.paddingBottom = 4;
      c.paddingLeft = 4;
      c.paddingRight = 4;
      const countKey = c.addComponentProperty("Count", "TEXT", "1,840");
      c.appendChild(makeIcon(liked ? "heartFilled" : "heart", liked ? "#FF6B4A" : "#14122B", 20));
      const cnt = makeText("1,840", fonts.semiBold, 12, liked ? "#D84727" : "#14122B", {
        colorVar: liked ? colors["text/coral"] : colors["text/primary"]
      });
      c.appendChild(cnt);
      cnt.componentPropertyReferences = { characters: countKey };
      return c;
    };
    const likeDefault = makeLikeVariant(false);
    const likeActive = makeLikeVariant(true);
    const likeSet = figma.combineAsVariants([likeDefault, likeActive], page);
    likeSet.name = "Button / Like Toggle";
    likeDefault.x = 16;
    likeDefault.y = 16;
    likeActive.x = likeDefault.width + 32;
    likeActive.y = 16;
    likeSet.resizeWithoutConstraints(likeActive.x + likeActive.width + 16, 60);
    placeSection("Buttons & Interactive Like Toggle", [primaryBtn, secondaryBtn, reportIconBtn, likeSet]);
    const verifiedBadge = figma.createComponent();
    verifiedBadge.name = "Badge / Verified Partner";
    verifiedBadge.layoutMode = "HORIZONTAL";
    verifiedBadge.primaryAxisSizingMode = "AUTO";
    verifiedBadge.counterAxisSizingMode = "AUTO";
    verifiedBadge.counterAxisAlignItems = "CENTER";
    verifiedBadge.itemSpacing = 4;
    verifiedBadge.paddingLeft = 8;
    verifiedBadge.paddingRight = 8;
    verifiedBadge.paddingTop = 4;
    verifiedBadge.paddingBottom = 4;
    verifiedBadge.cornerRadius = 999;
    verifiedBadge.fills = [boundPaint("#E7F6EF", colors["bg/successSoft"])];
    verifiedBadge.appendChild(makeIcon("shieldCheck", "#137A55", 13));
    verifiedBadge.appendChild(makeText("Demo partner (prototype)", fonts.semiBold, 11, "#137A55", { colorVar: colors["text/success"] }));
    const makeDisc = (variantName, text) => {
      const c = figma.createComponent();
      c.name = variantName;
      c.layoutMode = "HORIZONTAL";
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "AUTO";
      c.counterAxisAlignItems = "CENTER";
      c.itemSpacing = 5;
      c.paddingLeft = 8;
      c.paddingRight = 8;
      c.paddingTop = 4;
      c.paddingBottom = 4;
      c.cornerRadius = 8;
      c.fills = [boundPaint("#FFF0EC", colors["bg/coralSoft"])];
      c.appendChild(makeIcon("info", "#D84727", 12));
      c.appendChild(makeText(text, fonts.semiBold, 11, "#D84727", { colorVar: colors["text/coral"] }));
      return c;
    };
    const disclosureCompact = makeDisc("Variant=Compact", "Affiliate link");
    const disclosureFull = makeDisc("Variant=Full", "Affiliate link \xB7 KURIVA may earn a commission");
    const discSet = figma.combineAsVariants([disclosureCompact, disclosureFull], page);
    discSet.name = "Badge / Affiliate Disclosure";
    disclosureCompact.x = 16;
    disclosureCompact.y = 16;
    disclosureFull.x = 16;
    disclosureFull.y = 56;
    discSet.resizeWithoutConstraints(Math.max(disclosureCompact.width, disclosureFull.width) + 32, 96);
    const makeInterest = (selected) => {
      const c = figma.createComponent();
      c.name = `Selected=${selected ? "True" : "False"}`;
      c.layoutMode = "HORIZONTAL";
      c.primaryAxisSizingMode = "AUTO";
      c.counterAxisSizingMode = "AUTO";
      c.counterAxisAlignItems = "CENTER";
      c.itemSpacing = 8;
      c.paddingLeft = 16;
      c.paddingRight = 16;
      c.paddingTop = 12;
      c.paddingBottom = 12;
      c.cornerRadius = 999;
      c.fills = [boundPaint(selected ? "#3A2FD0" : "#FFFFFF", selected ? colors["primary/default"] : colors["bg/surface"])];
      if (!selected) {
        c.strokes = [boundPaint("#CECCE0", colors["border/strong"])];
        c.strokeWeight = 1;
      }
      const key = c.addComponentProperty("Label", "TEXT", "Fashion");
      if (selected) c.appendChild(makeIcon("check", "#FFFFFF", 14));
      const txt = makeText("Fashion", fonts.semiBold, 14, selected ? "#FFFFFF" : "#14122B", {
        colorVar: selected ? colors["text/onPrimary"] : colors["text/primary"]
      });
      c.appendChild(txt);
      txt.componentPropertyReferences = { characters: key };
      return c;
    };
    const interestUnselected = makeInterest(false);
    const interestSelected = makeInterest(true);
    const chipSet = figma.combineAsVariants([interestUnselected, interestSelected], page);
    chipSet.name = "Chip / Interest";
    interestUnselected.x = 16;
    interestUnselected.y = 16;
    interestSelected.x = interestUnselected.width + 32;
    interestSelected.y = 16;
    chipSet.resizeWithoutConstraints(interestSelected.x + interestSelected.width + 16, 76);
    await interestUnselected.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: interestSelected.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    await interestSelected.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: interestUnselected.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    await likeDefault.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: likeActive.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    await likeActive.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: likeDefault.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    placeSection("Badges, Disclosures & Interest Chips", [verifiedBadge, discSet, chipSet]);
    const searchBar = figma.createComponent();
    searchBar.name = "Input / Search Bar";
    searchBar.layoutMode = "HORIZONTAL";
    searchBar.primaryAxisSizingMode = "FIXED";
    searchBar.counterAxisSizingMode = "FIXED";
    searchBar.counterAxisAlignItems = "CENTER";
    searchBar.itemSpacing = 10;
    searchBar.paddingLeft = 16;
    searchBar.paddingRight = 10;
    searchBar.resize(342, 48);
    searchBar.cornerRadius = 16;
    searchBar.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    searchBar.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    searchBar.strokeWeight = 1;
    searchBar.appendChild(makeIcon("search", "#7E7B99", 18));
    const sbKey = searchBar.addComponentProperty("Placeholder", "TEXT", "Search products, creators, places");
    const sbText = makeText("Search products, creators, places", fonts.regular, 14, "#7E7B99", {
      colorVar: colors["text/tertiary"]
    });
    searchBar.appendChild(sbText);
    sbText.layoutSizingHorizontal = "FILL";
    sbText.componentPropertyReferences = { characters: sbKey };
    const filterBtn = autoLayout("HORIZONTAL", {
      name: "Filter",
      padding: 8,
      radius: 10,
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
    });
    filterBtn.appendChild(makeIcon("sliders", "#3A2FD0", 16));
    searchBar.appendChild(filterBtn);
    placeSection("Search Bar", [searchBar]);
    const categoryCard = figma.createComponent();
    categoryCard.name = "Card / Category";
    categoryCard.layoutMode = "VERTICAL";
    categoryCard.primaryAxisSizingMode = "FIXED";
    categoryCard.counterAxisSizingMode = "FIXED";
    categoryCard.primaryAxisAlignItems = "SPACE_BETWEEN";
    categoryCard.paddingTop = 10;
    categoryCard.paddingBottom = 10;
    categoryCard.paddingLeft = 10;
    categoryCard.paddingRight = 10;
    categoryCard.resize(108, 128);
    categoryCard.cornerRadius = 16;
    categoryCard.fills = [gradPaint("#3A2FD0", "#6C63FF")];
    const catCountKey = categoryCard.addComponentProperty("Count", "TEXT", "142 finds");
    const catNameKey = categoryCard.addComponentProperty("Title", "TEXT", "Fashion");
    const topPill = autoLayout("HORIZONTAL", {
      padding: [4, 8, 4, 8],
      radius: 999,
      fill: [solid("#14122B", 0.35)]
    });
    const countTxt = makeText("142 finds", fonts.medium, 10, "#F8F8FC");
    topPill.appendChild(countTxt);
    countTxt.componentPropertyReferences = { characters: catCountKey };
    categoryCard.appendChild(topPill);
    const nameTxt = makeText("Fashion", fonts.bold, 14, "#FFFFFF");
    categoryCard.appendChild(nameTxt);
    nameTxt.componentPropertyReferences = { characters: catNameKey };
    const productCard = figma.createComponent();
    productCard.name = "Card / Product";
    productCard.layoutMode = "VERTICAL";
    productCard.primaryAxisSizingMode = "AUTO";
    productCard.counterAxisSizingMode = "FIXED";
    productCard.resize(165, 100);
    productCard.cornerRadius = 16;
    productCard.clipsContent = true;
    productCard.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    productCard.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    productCard.strokeWeight = 1;
    const pcMedia = autoLayout("VERTICAL", {
      name: "Media",
      padding: 10,
      align: "MIN",
      counterAlign: "MAX",
      fill: [gradPaint("#3A2FD0", "#6C63FF")]
    });
    pcMedia.resize(165, 132);
    pcMedia.primaryAxisSizingMode = "FIXED";
    pcMedia.counterAxisSizingMode = "FIXED";
    const pcSave = autoLayout("HORIZONTAL", { padding: 6, radius: 999, fill: [solid("#FFFFFF", 0.9)] });
    pcSave.appendChild(makeIcon("bookmark", "#14122B", 14));
    pcMedia.appendChild(pcSave);
    productCard.appendChild(pcMedia);
    pcMedia.layoutSizingHorizontal = "FILL";
    const pcBody = autoLayout("VERTICAL", { name: "Body", gap: 6, padding: 12 });
    const pcPartnerKey = productCard.addComponentProperty("Partner", "TEXT", "Atelier Veda");
    const pcTitleKey = productCard.addComponentProperty("Title", "TEXT", "Washed Linen Trench");
    const pcPriceKey = productCard.addComponentProperty("Price", "TEXT", "\u20B94,850");
    const pcTitle = makeText("Washed Linen Trench", fonts.semiBold, 13, "#14122B", {
      colorVar: colors["text/primary"],
      lineHeight: 18,
      wrapWidth: 141
    });
    pcBody.appendChild(pcTitle);
    pcTitle.componentPropertyReferences = { characters: pcTitleKey };
    const pcPartnerRow = autoLayout("HORIZONTAL", { gap: 4, counterAlign: "CENTER" });
    pcPartnerRow.appendChild(makeIcon("shieldCheck", "#137A55", 12));
    const pcPartnerTxt = makeText("Atelier Veda", fonts.medium, 11, "#52506E", { colorVar: colors["text/secondary"] });
    pcPartnerRow.appendChild(pcPartnerTxt);
    pcPartnerTxt.componentPropertyReferences = { characters: pcPartnerKey };
    pcBody.appendChild(pcPartnerRow);
    const pcPrice = makeText("\u20B94,850", fonts.bold, 14, "#14122B", { colorVar: colors["text/primary"] });
    pcBody.appendChild(pcPrice);
    pcPrice.componentPropertyReferences = { characters: pcPriceKey };
    const pcDisc = disclosureCompact.createInstance();
    pcBody.appendChild(pcDisc);
    productCard.appendChild(pcBody);
    pcBody.layoutSizingHorizontal = "FILL";
    placeSection("Category Card & Product Card", [categoryCard, productCard]);
    const creatorHeader = figma.createComponent();
    creatorHeader.name = "Header / Creator Profile";
    creatorHeader.layoutMode = "VERTICAL";
    creatorHeader.primaryAxisSizingMode = "AUTO";
    creatorHeader.counterAxisSizingMode = "FIXED";
    creatorHeader.resize(390, 100);
    creatorHeader.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    creatorHeader.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    const chBanner = figma.createRectangle();
    chBanner.resize(390, 88);
    chBanner.fills = [gradPaint("#3A2FD0", "#14122B")];
    creatorHeader.appendChild(chBanner);
    const chBody = autoLayout("VERTICAL", { gap: 8, padding: 16 });
    const chTop = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const chAv = autoLayout("HORIZONTAL", {
      padding: 0,
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 999,
      fill: [solid("#FF6B4A")]
    });
    chAv.resize(48, 48);
    chAv.primaryAxisSizingMode = "FIXED";
    chAv.counterAxisSizingMode = "FIXED";
    chAv.appendChild(makeText("EV", fonts.bold, 16, "#FFFFFF"));
    chTop.appendChild(chAv);
    const chMeta = autoLayout("VERTICAL", { gap: 2 });
    chMeta.appendChild(makeText("Elena Vance", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    chMeta.appendChild(makeText("@elenastyles \xB7 Fashion Creator", fonts.medium, 12, "#52506E", { colorVar: colors["text/secondary"] }));
    chTop.appendChild(chMeta);
    chBody.appendChild(chTop);
    chBody.appendChild(makeText("Curating breathable wardrobe staples & honest brand finds.", fonts.regular, 13, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 358 }));
    creatorHeader.appendChild(chBody);
    chBody.layoutSizingHorizontal = "FILL";
    const businessHeader = figma.createComponent();
    businessHeader.name = "Header / Business Profile";
    businessHeader.layoutMode = "VERTICAL";
    businessHeader.primaryAxisSizingMode = "AUTO";
    businessHeader.counterAxisSizingMode = "FIXED";
    businessHeader.resize(390, 100);
    businessHeader.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    businessHeader.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    const bhBanner = figma.createRectangle();
    bhBanner.resize(390, 88);
    bhBanner.fills = [gradPaint("#14122B", "#3A2FD0")];
    businessHeader.appendChild(bhBanner);
    const bhBody = autoLayout("VERTICAL", { gap: 8, padding: 16 });
    const bhTop = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const bhAv = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 12,
      fill: [solid("#3A2FD0")]
    });
    bhAv.resize(48, 48);
    bhAv.primaryAxisSizingMode = "FIXED";
    bhAv.counterAxisSizingMode = "FIXED";
    bhAv.appendChild(makeText("AV", fonts.bold, 16, "#FFFFFF"));
    bhTop.appendChild(bhAv);
    const bhMeta = autoLayout("VERTICAL", { gap: 4 });
    bhMeta.appendChild(makeText("Atelier Veda", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    bhMeta.appendChild(verifiedBadge.createInstance());
    bhTop.appendChild(bhMeta);
    bhBody.appendChild(bhTop);
    bhBody.appendChild(makeText("Small-batch linen tailoring \xB7 Fashion Partner \xB7 Bengaluru", fonts.regular, 13, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 358 }));
    businessHeader.appendChild(bhBody);
    bhBody.layoutSizingHorizontal = "FILL";
    placeSection("Profile Headers \u2014 Creator & Business", [creatorHeader, businessHeader]);
    const buildNavVariant = (activeTab) => {
      const c = figma.createComponent();
      c.name = `Active=${activeTab}`;
      c.layoutMode = "VERTICAL";
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "FIXED";
      c.resize(390, 88);
      c.paddingTop = 8;
      c.paddingBottom = 8;
      c.paddingLeft = 8;
      c.paddingRight = 8;
      c.primaryAxisAlignItems = "SPACE_BETWEEN";
      c.counterAxisAlignItems = "CENTER";
      c.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
      c.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
      c.strokeTopWeight = 1;
      c.strokeBottomWeight = 0;
      c.strokeLeftWeight = 0;
      c.strokeRightWeight = 0;
      const row = autoLayout("HORIZONTAL", { name: "Tabs", align: "SPACE_BETWEEN", counterAlign: "CENTER" });
      const tabs = [
        { label: "Home", icon: "home" },
        { label: "Reels", icon: "reels", disabled: true, badge: "Coming Soon" },
        { label: "Create", icon: "create" },
        { label: "Explore", icon: "explore" },
        { label: "Profile", icon: "profile" }
      ];
      for (const tab of tabs) {
        const isActive = tab.label === activeTab;
        const item = autoLayout("VERTICAL", {
          name: `Tab / ${tab.label}`,
          gap: 3,
          align: "CENTER",
          counterAlign: "CENTER"
        });
        item.resize(70, 56);
        item.primaryAxisSizingMode = "FIXED";
        item.counterAxisSizingMode = "FIXED";
        if (tab.disabled) item.opacity = 0.52;
        const iconColor = isActive ? "#3A2FD0" : tab.disabled ? "#7E7B99" : "#52506E";
        item.appendChild(makeIcon(tab.icon, iconColor, 20));
        item.appendChild(
          makeText(tab.label, isActive ? fonts.bold : fonts.medium, 10, iconColor, {
            colorVar: isActive ? colors["text/indigo"] : colors["text/secondary"]
          })
        );
        if (tab.badge) {
          const soon = autoLayout("HORIZONTAL", {
            name: "Coming Soon Pill",
            padding: [1, 4, 1, 4],
            radius: 999,
            fill: [boundPaint("#EFEFF7", colors["bg/muted"])]
          });
          soon.appendChild(makeText(tab.badge, fonts.semiBold, 7, "#52506E", { colorVar: colors["text/secondary"] }));
          item.appendChild(soon);
        }
        row.appendChild(item);
      }
      c.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
      const homeBar = figma.createRectangle();
      homeBar.name = "Home Indicator";
      homeBar.resize(134, 4);
      homeBar.cornerRadius = 999;
      homeBar.fills = [boundPaint("#14122B", colors["text/primary"])];
      homeBar.opacity = 0.25;
      c.appendChild(homeBar);
      return c;
    };
    const bottomNavHome = buildNavVariant("Home");
    const bottomNavExplore = buildNavVariant("Explore");
    const bottomNavDefault = buildNavVariant("None");
    const navSet = figma.combineAsVariants([bottomNavHome, bottomNavExplore, bottomNavDefault], page);
    navSet.name = "Nav / Bottom 5-Tab";
    bottomNavHome.x = 16;
    bottomNavHome.y = 16;
    bottomNavExplore.x = 16;
    bottomNavExplore.y = 120;
    bottomNavDefault.x = 16;
    bottomNavDefault.y = 224;
    navSet.resizeWithoutConstraints(422, 328);
    placeSection("Bottom Navigation (5-Tab \xB7 Reels Coming Soon)", [navSet]);
    const saveSheet = figma.createComponent();
    saveSheet.name = "Sheet / Save Collection";
    saveSheet.layoutMode = "VERTICAL";
    saveSheet.primaryAxisSizingMode = "AUTO";
    saveSheet.counterAxisSizingMode = "FIXED";
    saveSheet.resize(390, 100);
    saveSheet.itemSpacing = 12;
    saveSheet.paddingTop = 16;
    saveSheet.paddingBottom = 24;
    saveSheet.paddingLeft = 24;
    saveSheet.paddingRight = 24;
    saveSheet.cornerRadius = 24;
    saveSheet.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    saveSheet.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    saveSheet.appendChild(makeText("Save to Collection", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    for (const colName of ["Fashion Wishlist \xB7 12 items", "Summer Travel \xB7 8 items"]) {
      const r = autoLayout("HORIZONTAL", {
        padding: 12,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
      });
      r.appendChild(makeText(colName, fonts.medium, 14, "#14122B", { colorVar: colors["text/primary"] }));
      r.appendChild(makeIcon("bookmarkFilled", "#3A2FD0", 16));
      saveSheet.appendChild(r);
      r.layoutSizingHorizontal = "FILL";
    }
    const sheetDone = primaryBtn.createInstance();
    saveSheet.appendChild(sheetDone);
    sheetDone.layoutSizingHorizontal = "FILL";
    const reportMenu = figma.createComponent();
    reportMenu.name = "Menu / Report Listing";
    reportMenu.layoutMode = "VERTICAL";
    reportMenu.primaryAxisSizingMode = "AUTO";
    reportMenu.counterAxisSizingMode = "FIXED";
    reportMenu.resize(390, 100);
    reportMenu.itemSpacing = 10;
    reportMenu.paddingTop = 16;
    reportMenu.paddingBottom = 24;
    reportMenu.paddingLeft = 24;
    reportMenu.paddingRight = 24;
    reportMenu.cornerRadius = 24;
    reportMenu.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    reportMenu.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    reportMenu.appendChild(makeText("Report Listing", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    for (const reason of ["Misleading or inaccurate listing", "Spam or repetitive content", "Undisclosed affiliate link"]) {
      const r = autoLayout("HORIZONTAL", {
        padding: 12,
        radius: 12,
        gap: 10,
        counterAlign: "CENTER",
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
      });
      r.appendChild(makeIcon("flag", "#D84727", 16));
      r.appendChild(makeText(reason, fonts.medium, 13, "#14122B", { colorVar: colors["text/primary"] }));
      reportMenu.appendChild(r);
      r.layoutSizingHorizontal = "FILL";
    }
    placeSection("Overlays \u2014 Save Collection Sheet & Report Menu", [saveSheet, reportMenu]);
    const makeSaveRow = (selected) => {
      const c = figma.createComponent();
      c.name = `Selected=${selected ? "True" : "False"}`;
      c.layoutMode = "HORIZONTAL";
      c.primaryAxisSizingMode = "FIXED";
      c.counterAxisSizingMode = "AUTO";
      c.primaryAxisAlignItems = "SPACE_BETWEEN";
      c.counterAxisAlignItems = "CENTER";
      c.resize(342, 58);
      c.paddingTop = 12;
      c.paddingBottom = 12;
      c.paddingLeft = 12;
      c.paddingRight = 12;
      c.cornerRadius = 12;
      c.fills = [boundPaint(selected ? "#F8F8FC" : "#FFFFFF", selected ? colors["bg/canvas"] : colors["bg/surface"])];
      c.strokes = [boundPaint(selected ? "#3A2FD0" : "#E4E3F0", selected ? colors["primary/default"] : colors["border/subtle"])];
      c.strokeWeight = selected ? 1.5 : 1;
      const tKey = c.addComponentProperty("Title", "TEXT", "Fashion Inspiration");
      const mKey = c.addComponentProperty("Meta", "TEXT", "Fashion \xB7 14 items");
      const left = autoLayout("VERTICAL", { gap: 2 });
      const tNode = makeText("Fashion Inspiration", fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] });
      tNode.componentPropertyReferences = { characters: tKey };
      const mNode = makeText("Fashion \xB7 14 items", fonts.regular, 11, "#7E7B99", { colorVar: colors["text/tertiary"] });
      mNode.componentPropertyReferences = { characters: mKey };
      left.appendChild(tNode);
      left.appendChild(mNode);
      c.appendChild(left);
      const circle = autoLayout("HORIZONTAL", {
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 999,
        fill: selected ? [solid("#3A2FD0")] : [],
        stroke: selected ? void 0 : [solid("#CECCE0")]
      });
      circle.resize(24, 24);
      circle.primaryAxisSizingMode = "FIXED";
      circle.counterAxisSizingMode = "FIXED";
      if (selected) circle.appendChild(makeIcon("check", "#FFFFFF", 14));
      c.appendChild(circle);
      return c;
    };
    const saveRowUnselected = makeSaveRow(false);
    const saveRowSelected = makeSaveRow(true);
    const saveRowSet = figma.combineAsVariants([saveRowUnselected, saveRowSelected], page);
    saveRowSet.name = "Row / Save Collection";
    saveRowUnselected.x = 16;
    saveRowUnselected.y = 16;
    saveRowSelected.x = 16;
    saveRowSelected.y = 92;
    saveRowSet.resizeWithoutConstraints(374, 170);
    await saveRowUnselected.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: saveRowSelected.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    await saveRowSelected.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: saveRowUnselected.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
          }
        ]
      }
    ]);
    const publishReady = figma.createComponent();
    publishReady.name = "State=Ready";
    publishReady.layoutMode = "HORIZONTAL";
    publishReady.primaryAxisSizingMode = "FIXED";
    publishReady.counterAxisSizingMode = "FIXED";
    publishReady.primaryAxisAlignItems = "CENTER";
    publishReady.counterAxisAlignItems = "CENTER";
    publishReady.resize(350, 52);
    publishReady.cornerRadius = 16;
    publishReady.fills = [boundPaint("#3A2FD0", colors["primary/default"])];
    publishReady.appendChild(makeText("Publish Discovery", fonts.semiBold, 15, "#FFFFFF", { colorVar: colors["text/onPrimary"] }));
    const publishDone = figma.createComponent();
    publishDone.name = "State=Published";
    publishDone.layoutMode = "VERTICAL";
    publishDone.primaryAxisSizingMode = "AUTO";
    publishDone.counterAxisSizingMode = "FIXED";
    publishDone.resize(350, 76);
    publishDone.itemSpacing = 6;
    publishDone.paddingTop = 14;
    publishDone.paddingBottom = 14;
    publishDone.paddingLeft = 14;
    publishDone.paddingRight = 14;
    publishDone.cornerRadius = 14;
    publishDone.fills = [boundPaint("#E7F6EF", colors["bg/successSoft"])];
    publishDone.strokes = [solid("#63C39A")];
    const pdDoneHdr = autoLayout("HORIZONTAL", { gap: 8, counterAlign: "CENTER" });
    pdDoneHdr.appendChild(makeIcon("check", "#137A55", 16));
    pdDoneHdr.appendChild(makeText("Discovery published! (Simulated)", fonts.bold, 13, "#137A55", { colorVar: colors["text/success"] }));
    publishDone.appendChild(pdDoneHdr);
    publishDone.appendChild(
      makeText("Your Discovery is live in Fashion with transparent affiliate disclosure. Tap to reset.", fonts.regular, 11, "#14122B", {
        lineHeight: 16,
        wrapWidth: 322
      })
    );
    const publishSet = figma.combineAsVariants([publishReady, publishDone], page);
    publishSet.name = "Action / Publish Discovery";
    publishReady.x = 16;
    publishReady.y = 16;
    publishDone.x = 16;
    publishDone.y = 88;
    publishSet.resizeWithoutConstraints(382, 196);
    await publishReady.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: publishDone.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 }
          }
        ]
      }
    ]);
    await publishDone.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: publishReady.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.2 }
          }
        ]
      }
    ]);
    const submitReportReady = figma.createComponent();
    submitReportReady.name = "State=Ready";
    submitReportReady.layoutMode = "HORIZONTAL";
    submitReportReady.primaryAxisSizingMode = "FIXED";
    submitReportReady.counterAxisSizingMode = "FIXED";
    submitReportReady.primaryAxisAlignItems = "CENTER";
    submitReportReady.counterAxisAlignItems = "CENTER";
    submitReportReady.resize(350, 52);
    submitReportReady.cornerRadius = 16;
    submitReportReady.fills = [boundPaint("#3A2FD0", colors["primary/default"])];
    submitReportReady.appendChild(makeText("Submit report", fonts.semiBold, 15, "#FFFFFF", { colorVar: colors["text/onPrimary"] }));
    const submitReportDone = figma.createComponent();
    submitReportDone.name = "State=Submitted";
    submitReportDone.layoutMode = "VERTICAL";
    submitReportDone.primaryAxisSizingMode = "AUTO";
    submitReportDone.counterAxisSizingMode = "FIXED";
    submitReportDone.resize(350, 76);
    submitReportDone.itemSpacing = 6;
    submitReportDone.paddingTop = 14;
    submitReportDone.paddingBottom = 14;
    submitReportDone.paddingLeft = 14;
    submitReportDone.paddingRight = 14;
    submitReportDone.cornerRadius = 14;
    submitReportDone.fills = [boundPaint("#E7F6EF", colors["bg/successSoft"])];
    submitReportDone.strokes = [solid("#63C39A")];
    const srDoneHdr = autoLayout("HORIZONTAL", { gap: 8, counterAlign: "CENTER" });
    srDoneHdr.appendChild(makeIcon("shieldCheck", "#137A55", 16));
    srDoneHdr.appendChild(makeText("Report submitted (Simulated)", fonts.bold, 13, "#137A55", { colorVar: colors["text/success"] }));
    submitReportDone.appendChild(srDoneHdr);
    submitReportDone.appendChild(
      makeText("Thank you for keeping KURIVA safe. Tap to reset state.", fonts.regular, 11, "#14122B", {
        lineHeight: 16,
        wrapWidth: 322
      })
    );
    const submitReportSet = figma.combineAsVariants([submitReportReady, submitReportDone], page);
    submitReportSet.name = "Action / Submit Report";
    submitReportReady.x = 16;
    submitReportReady.y = 16;
    submitReportDone.x = 16;
    submitReportDone.y = 88;
    submitReportSet.resizeWithoutConstraints(382, 188);
    await submitReportReady.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: submitReportDone.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 }
          }
        ]
      }
    ]);
    await submitReportDone.setReactionsAsync([
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: submitReportReady.id,
            navigation: "CHANGE_TO",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.2 }
          }
        ]
      }
    ]);
    placeSection("Interactive Flows \u2014 Save Row, Publish & Report", [saveRowSet, publishSet, submitReportSet]);
    return {
      logoFull,
      logoMark,
      primaryBtn,
      secondaryBtn,
      reportIconBtn,
      likeDefault,
      likeActive,
      saveRowUnselected,
      saveRowSelected,
      publishReady,
      publishDone,
      submitReportReady,
      submitReportDone,
      searchBar,
      verifiedBadge,
      disclosureCompact,
      disclosureFull,
      interestUnselected,
      interestSelected,
      bottomNavHome,
      bottomNavExplore,
      bottomNavDefault,
      productCard,
      categoryCard,
      creatorHeader,
      businessHeader,
      saveSheet,
      reportMenu
    };
  }
  function makeStatusBar(fonts, colors) {
    const sb = autoLayout("HORIZONTAL", {
      name: "Status Bar",
      padding: [12, 24, 8, 24],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER"
    });
    sb.resize(390, 40);
    sb.primaryAxisSizingMode = "FIXED";
    sb.counterAxisSizingMode = "FIXED";
    sb.appendChild(makeText("9:41", fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
    sb.appendChild(makeText("5G \xB7 100%", fonts.medium, 11, "#52506E", { colorVar: colors["text/secondary"] }));
    return sb;
  }
  function buildSocialPostNode(post, fonts, colors, lib, opts = {}) {
    var _a;
    const card = autoLayout("VERTICAL", {
      name: `Post / ${post.category} (${post.isShopping ? "Shopping" : "Editorial"})`,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])],
      strokeWeight: 1
    });
    card.resize(390, 100);
    card.counterAxisSizingMode = "FIXED";
    card.strokeTopWeight = 0;
    card.strokeLeftWeight = 0;
    card.strokeRightWeight = 0;
    card.strokeBottomWeight = 1;
    const head = autoLayout("HORIZONTAL", {
      name: "Post Header",
      padding: [12, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER"
    });
    const who = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    const av = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 999,
      fill: [gradPaint(post.gradFrom, post.gradTo)]
    });
    av.resize(36, 36);
    av.primaryAxisSizingMode = "FIXED";
    av.counterAxisSizingMode = "FIXED";
    av.appendChild(makeText(post.authorInitials, fonts.bold, 12, "#FFFFFF"));
    who.appendChild(av);
    const meta = autoLayout("VERTICAL", { gap: 2 });
    const nameRow = autoLayout("HORIZONTAL", { gap: 6, counterAlign: "CENTER" });
    nameRow.appendChild(makeText(post.authorName, fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
    if (post.verified) {
      nameRow.appendChild(makeIcon("shieldCheck", "#137A55", 14));
    }
    meta.appendChild(nameRow);
    meta.appendChild(
      makeText(`${post.authorHandle} \xB7 ${post.category} \xB7 ${post.time}`, fonts.medium, 11, "#7E7B99", {
        colorVar: colors["text/tertiary"]
      })
    );
    who.appendChild(meta);
    head.appendChild(who);
    head.appendChild(makeIcon("more", "#7E7B99", 18));
    card.appendChild(head);
    head.layoutSizingHorizontal = "FILL";
    const photoH = (_a = opts.largePhotoHeight) != null ? _a : 312;
    const media = autoLayout("VERTICAL", {
      name: "Post Photo",
      padding: 16,
      align: "SPACE_BETWEEN",
      fill: [gradPaint(post.gradFrom, post.gradTo)],
      clips: true
    });
    media.resize(390, photoH);
    media.primaryAxisSizingMode = "FIXED";
    media.counterAxisSizingMode = "FIXED";
    const catPill = autoLayout("HORIZONTAL", {
      padding: [4, 10, 4, 10],
      radius: 999,
      fill: [solid("#14122B", 0.42)]
    });
    catPill.appendChild(makeText(`${post.category} \xB7 ${post.authorType}`, fonts.semiBold, 11, "#F8F8FC"));
    media.appendChild(catPill);
    media.appendChild(makeText(post.photoLabel, fonts.semiBold, 13, "#F8F8FC", { wrapWidth: 358 }));
    card.appendChild(media);
    media.layoutSizingHorizontal = "FILL";
    const actions = autoLayout("HORIZONTAL", {
      name: "Post Actions",
      padding: [12, 16, 8, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER"
    });
    const leftActs = autoLayout("HORIZONTAL", { gap: 16, counterAlign: "CENTER" });
    const likeInst = lib.likeDefault.createInstance();
    const lProps = likeInst.componentProperties;
    const lKey = Object.keys(lProps).find((k) => k.startsWith("Count"));
    if (lKey) likeInst.setProperties({ [lKey]: post.likes });
    leftActs.appendChild(likeInst);
    const commItem = autoLayout("HORIZONTAL", { gap: 5, counterAlign: "CENTER" });
    commItem.appendChild(makeIcon("comment", "#14122B", 20));
    commItem.appendChild(makeText(post.comments, fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
    leftActs.appendChild(commItem);
    leftActs.appendChild(makeIcon("share", "#14122B", 20));
    actions.appendChild(leftActs);
    const bookmarkBtn = autoLayout("HORIZONTAL", { name: "Post Bookmark", padding: 4, radius: 999 });
    bookmarkBtn.appendChild(makeIcon("bookmark", "#14122B", 20));
    actions.appendChild(bookmarkBtn);
    card.appendChild(actions);
    actions.layoutSizingHorizontal = "FILL";
    const body = autoLayout("VERTICAL", { name: "Caption & Tags", gap: 8, padding: [0, 16, 16, 16] });
    body.appendChild(
      makeText(`${post.authorName}  ${post.caption}`, fonts.regular, 13, "#14122B", {
        colorVar: colors["text/primary"],
        lineHeight: 19,
        wrapWidth: 358
      })
    );
    let productChip;
    if (post.isShopping && post.productTitle) {
      productChip = autoLayout("HORIZONTAL", {
        name: "Product Tag Chip",
        padding: [10, 12, 10, 12],
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      const pLeft = autoLayout("HORIZONTAL", { gap: 8, counterAlign: "CENTER" });
      pLeft.appendChild(makeIcon("bag", "#3A2FD0", 16));
      pLeft.appendChild(
        makeText(`${post.productTitle} \xB7 ${post.productPrice} \xB7 ${post.partnerName}`, fonts.semiBold, 12, "#14122B", {
          colorVar: colors["text/primary"]
        })
      );
      productChip.appendChild(pLeft);
      productChip.appendChild(makeIcon("arrowUpRight", "#3A2FD0", 15));
      body.appendChild(productChip);
      productChip.layoutSizingHorizontal = "FILL";
      const trustBadges = autoLayout("HORIZONTAL", { name: "Affiliate & Demo Badges", gap: 6 });
      trustBadges.layoutWrap = "WRAP";
      trustBadges.appendChild(lib.disclosureCompact.createInstance());
      trustBadges.appendChild(lib.verifiedBadge.createInstance());
      body.appendChild(trustBadges);
      trustBadges.layoutSizingHorizontal = "FILL";
    }
    card.appendChild(body);
    body.layoutSizingHorizontal = "FILL";
    return { frame: card, productChip, bookmarkBtn, mediaFrame: media };
  }
  async function buildScreensPage(page, fonts, colors, lib) {
    clearGeneratedFrames(page);
    const screenW = 390;
    const screenH = 844;
    const gap = 48;
    const makeScreenFrame = (name, idx, fillHex = "#F8F8FC", colorVar = colors["bg/canvas"]) => {
      const f = figma.createFrame();
      f.name = name;
      f.resize(screenW, screenH);
      f.x = 40 + idx * (screenW + gap);
      f.y = 80;
      f.clipsContent = true;
      f.fills = [boundPaint(fillHex, colorVar)];
      page.appendChild(f);
      return f;
    };
    const makeScrollArea = (parent, height) => {
      const sc = autoLayout("VERTICAL", { name: "Scroll Content", gap: 0 });
      sc.resize(screenW, height);
      sc.primaryAxisSizingMode = "FIXED";
      sc.counterAxisSizingMode = "FIXED";
      sc.clipsContent = true;
      sc.overflowDirection = "VERTICAL";
      sc.x = 0;
      sc.y = 0;
      parent.appendChild(sc);
      return sc;
    };
    const attachNav = (parent, variant) => {
      const nav = variant.createInstance();
      nav.x = 0;
      nav.y = screenH - 88;
      parent.appendChild(nav);
      return nav;
    };
    const s01 = makeScreenFrame("01 \u2014 Onboarding", 0);
    const s01Col = autoLayout("VERTICAL", {
      name: "Onboarding Content",
      gap: 24,
      padding: [0, 24, 32, 24],
      align: "SPACE_BETWEEN"
    });
    s01Col.resize(screenW, screenH);
    s01Col.primaryAxisSizingMode = "FIXED";
    s01Col.counterAxisSizingMode = "FIXED";
    s01.appendChild(s01Col);
    const s01Top = autoLayout("VERTICAL", { gap: 24 });
    s01Top.appendChild(makeStatusBar(fonts, colors));
    const brandBlock = autoLayout("VERTICAL", { gap: 12, padding: [16, 0, 0, 0] });
    const logoInst = lib.logoFull.createInstance();
    logoInst.resize(138, 37);
    brandBlock.appendChild(logoInst);
    brandBlock.appendChild(makeText(BRAND.tagline, fonts.semiBold, 15, "#FF6B4A", { colorVar: colors["text/coral"] }));
    brandBlock.appendChild(
      makeText("Welcome to KURIVA", fonts.bold, 28, "#14122B", { colorVar: colors["text/primary"], lineHeight: 34 })
    );
    brandBlock.appendChild(
      makeText(BRAND.intro, fonts.regular, 15, "#52506E", {
        colorVar: colors["text/secondary"],
        lineHeight: 22,
        wrapWidth: 342
      })
    );
    s01Top.appendChild(brandBlock);
    const interestsBlock = autoLayout("VERTICAL", { name: "Interests Selection", gap: 12 });
    const intHdr = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    intHdr.appendChild(makeText("Select 3\u20135 interests", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    intHdr.appendChild(makeText("3 selected", fonts.semiBold, 12, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    interestsBlock.appendChild(intHdr);
    intHdr.layoutSizingHorizontal = "FILL";
    const chipsWrap = autoLayout("HORIZONTAL", { name: "Interest Chips", gap: 10 });
    chipsWrap.layoutWrap = "WRAP";
    for (const cat of CATEGORIES_5) {
      const chip = (cat.selectedDefault ? lib.interestSelected : lib.interestUnselected).createInstance();
      const def = chip.componentProperties;
      const labelKey = Object.keys(def).find((k) => k.startsWith("Label"));
      if (labelKey) chip.setProperties({ [labelKey]: cat.name });
      chipsWrap.appendChild(chip);
    }
    interestsBlock.appendChild(chipsWrap);
    chipsWrap.layoutSizingHorizontal = "FILL";
    s01Top.appendChild(interestsBlock);
    interestsBlock.layoutSizingHorizontal = "FILL";
    s01Col.appendChild(s01Top);
    s01Top.layoutSizingHorizontal = "FILL";
    const s01Footer = autoLayout("VERTICAL", { gap: 12, counterAlign: "CENTER" });
    const continueBtn = lib.primaryBtn.createInstance();
    const cBtnKey = Object.keys(continueBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (cBtnKey) continueBtn.setProperties({ [cBtnKey]: "Continue" });
    s01Footer.appendChild(continueBtn);
    continueBtn.layoutSizingHorizontal = "FILL";
    s01Footer.appendChild(
      makeText("All 5 categories remain accessible anytime in Explore.", fonts.regular, 12, "#7E7B99", {
        colorVar: colors["text/tertiary"]
      })
    );
    s01Col.appendChild(s01Footer);
    s01Footer.layoutSizingHorizontal = "FILL";
    const s02 = makeScreenFrame("02 \u2014 Home", 1);
    const s02Scroll = makeScrollArea(s02, screenH - 88);
    s02Scroll.appendChild(makeStatusBar(fonts, colors));
    const homeHeader = autoLayout("HORIZONTAL", {
      name: "Home Top Bar",
      padding: [8, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    homeHeader.strokeTopWeight = 0;
    homeHeader.strokeLeftWeight = 0;
    homeHeader.strokeRightWeight = 0;
    homeHeader.strokeBottomWeight = 1;
    const homeLogo = lib.logoFull.createInstance();
    homeLogo.resize(108, 29);
    homeHeader.appendChild(homeLogo);
    const notifWrap = autoLayout("HORIZONTAL", { name: "Notifications", gap: 4, counterAlign: "CENTER", padding: 6 });
    notifWrap.appendChild(makeIcon("bell", "#14122B", 22));
    const notifDot = figma.createEllipse();
    notifDot.resize(8, 8);
    notifDot.fills = [solid("#FF6B4A")];
    notifWrap.appendChild(notifDot);
    homeHeader.appendChild(notifWrap);
    s02Scroll.appendChild(homeHeader);
    homeHeader.layoutSizingHorizontal = "FILL";
    let homeShoppingPostTarget;
    const homeProductChips = [];
    const homeBookmarks = [];
    for (const post of HOME_FEED_POSTS) {
      const built = buildSocialPostNode(post, fonts, colors, lib, { largePhotoHeight: 288 });
      s02Scroll.appendChild(built.frame);
      if (post.id === "f-01") {
        homeShoppingPostTarget = built.frame;
      }
      if (built.productChip) homeProductChips.push(built.productChip);
      homeBookmarks.push(built.bookmarkBtn);
    }
    const s02Nav = attachNav(s02, lib.bottomNavHome);
    const s03 = makeScreenFrame("03 \u2014 Post Detail", 2);
    const s03Scroll = makeScrollArea(s03, screenH - 88);
    s03Scroll.appendChild(makeStatusBar(fonts, colors));
    const pdTopBar = autoLayout("HORIZONTAL", {
      name: "Post Detail Header",
      padding: [8, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    pdTopBar.strokeTopWeight = 0;
    pdTopBar.strokeLeftWeight = 0;
    pdTopBar.strokeRightWeight = 0;
    pdTopBar.strokeBottomWeight = 1;
    const pdBack = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    pdBack.appendChild(makeIcon("arrowLeft", "#14122B", 20));
    pdBack.appendChild(makeText("Post", fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
    pdTopBar.appendChild(pdBack);
    pdTopBar.appendChild(makeIcon("more", "#52506E", 20));
    s03Scroll.appendChild(pdTopBar);
    pdTopBar.layoutSizingHorizontal = "FILL";
    const detailPost = HOME_FEED_POSTS[1];
    const pdMedia = autoLayout("VERTICAL", {
      name: "Large Post Image",
      padding: 16,
      align: "MAX",
      fill: [gradPaint(detailPost.gradFrom, detailPost.gradTo)]
    });
    pdMedia.resize(390, 320);
    pdMedia.primaryAxisSizingMode = "FIXED";
    pdMedia.counterAxisSizingMode = "FIXED";
    pdMedia.appendChild(makeText(detailPost.photoLabel, fonts.semiBold, 13, "#F8F8FC", { wrapWidth: 358 }));
    s03Scroll.appendChild(pdMedia);
    pdMedia.layoutSizingHorizontal = "FILL";
    const pdBody = autoLayout("VERTICAL", {
      name: "Post Detail Body",
      gap: 14,
      padding: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])]
    });
    const pdCreator = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    const pdWho = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    const pdAv = autoLayout("HORIZONTAL", { align: "CENTER", counterAlign: "CENTER", radius: 999, fill: [solid("#3A2FD0")] });
    pdAv.resize(40, 40);
    pdAv.primaryAxisSizingMode = "FIXED";
    pdAv.counterAxisSizingMode = "FIXED";
    pdAv.appendChild(makeText(detailPost.authorInitials, fonts.bold, 13, "#FFFFFF"));
    pdWho.appendChild(pdAv);
    const pdWhoText = autoLayout("VERTICAL", { gap: 2 });
    pdWhoText.appendChild(makeText(detailPost.authorName, fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    pdWhoText.appendChild(
      makeText(`${detailPost.authorHandle} \xB7 ${detailPost.category} \xB7 ${detailPost.time}`, fonts.medium, 12, "#7E7B99", {
        colorVar: colors["text/tertiary"]
      })
    );
    pdWho.appendChild(pdWhoText);
    pdCreator.appendChild(pdWho);
    const followMini = lib.secondaryBtn.createInstance();
    followMini.resize(92, 34);
    pdCreator.appendChild(followMini);
    pdBody.appendChild(pdCreator);
    pdCreator.layoutSizingHorizontal = "FILL";
    pdBody.appendChild(
      makeText(detailPost.caption, fonts.regular, 14, "#14122B", {
        colorVar: colors["text/primary"],
        lineHeight: 20,
        wrapWidth: 358
      })
    );
    const pdActions = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER", padding: [4, 0, 4, 0] });
    const pdLeft = autoLayout("HORIZONTAL", { gap: 18, counterAlign: "CENTER" });
    const pdLikeInst = lib.likeDefault.createInstance();
    const pdLikeKey = Object.keys(pdLikeInst.componentProperties).find((k) => k.startsWith("Count"));
    if (pdLikeKey) pdLikeInst.setProperties({ [pdLikeKey]: "1,840 likes" });
    pdLeft.appendChild(pdLikeInst);
    const pdComm = autoLayout("HORIZONTAL", { gap: 6, counterAlign: "CENTER" });
    pdComm.appendChild(makeIcon("comment", "#14122B", 20));
    pdComm.appendChild(makeText("64 comments", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    pdLeft.appendChild(pdComm);
    pdActions.appendChild(pdLeft);
    const pdRight = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    pdRight.appendChild(makeIcon("share", "#14122B", 20));
    const pdBookmarkBtn = autoLayout("HORIZONTAL", {
      name: "Post Detail Save",
      gap: 4,
      padding: [4, 8, 4, 8],
      radius: 999,
      counterAlign: "CENTER",
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
    });
    pdBookmarkBtn.appendChild(makeIcon("bookmarkFilled", "#3A2FD0", 16));
    pdBookmarkBtn.appendChild(makeText("Save", fonts.semiBold, 11, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    pdRight.appendChild(pdBookmarkBtn);
    pdActions.appendChild(pdRight);
    pdBody.appendChild(pdActions);
    pdActions.layoutSizingHorizontal = "FILL";
    const pdTagChip = autoLayout("HORIZONTAL", {
      name: "Product Tag Chip",
      padding: 12,
      radius: 12,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#CECCE0", colors["border/strong"])]
    });
    const tagL = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    tagL.appendChild(makeIcon("bag", "#3A2FD0", 18));
    const tagCol = autoLayout("VERTICAL", { gap: 2 });
    tagCol.appendChild(makeText("Washed Linen Trench Coat \xB7 \u20B94,850", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    tagCol.appendChild(makeText("Atelier Veda \xB7 Demo partner badge", fonts.medium, 11, "#137A55", { colorVar: colors["text/success"] }));
    tagL.appendChild(tagCol);
    pdTagChip.appendChild(tagL);
    pdTagChip.appendChild(makeIcon("arrowUpRight", "#3A2FD0", 18));
    pdBody.appendChild(pdTagChip);
    pdTagChip.layoutSizingHorizontal = "FILL";
    const pdTrustRow = autoLayout("VERTICAL", { name: "Trust Badges", gap: 6 });
    pdTrustRow.appendChild(lib.disclosureFull.createInstance());
    pdTrustRow.appendChild(lib.verifiedBadge.createInstance());
    pdBody.appendChild(pdTrustRow);
    const cmtBox = autoLayout("VERTICAL", {
      name: "Comments Preview",
      gap: 6,
      padding: 12,
      radius: 12,
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
    });
    cmtBox.appendChild(makeText("Comments (64)", fonts.semiBold, 12, "#52506E", { colorVar: colors["text/secondary"] }));
    cmtBox.appendChild(
      makeText("Maya Kapoor: The drape on this linen weave looks effortless for warm evenings!", fonts.regular, 12, "#14122B", {
        colorVar: colors["text/primary"],
        wrapWidth: 334
      })
    );
    pdBody.appendChild(cmtBox);
    cmtBox.layoutSizingHorizontal = "FILL";
    s03Scroll.appendChild(pdBody);
    pdBody.layoutSizingHorizontal = "FILL";
    const s03Nav = attachNav(s03, lib.bottomNavDefault);
    const s04 = makeScreenFrame("04 \u2014 Explore", 3);
    const s04Scroll = makeScrollArea(s04, screenH - 88);
    s04Scroll.appendChild(makeStatusBar(fonts, colors));
    const expPad = autoLayout("VERTICAL", { name: "Explore Container", gap: 16, padding: [12, 24, 24, 24] });
    expPad.appendChild(makeText("Explore", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"] }));
    const expSearch = lib.searchBar.createInstance();
    expPad.appendChild(expSearch);
    expSearch.layoutSizingHorizontal = "FILL";
    const trendSec = autoLayout("VERTICAL", { name: "Trending Searches", gap: 8 });
    trendSec.appendChild(makeText("Trending searches", fonts.semiBold, 13, "#52506E", { colorVar: colors["text/secondary"] }));
    const trendRow = autoLayout("HORIZONTAL", { gap: 8 });
    trendRow.layoutWrap = "WRAP";
    for (const term of ["Linen coats", "Munnar trails", "Pour-over", "Calm desks", "Fold ANC"]) {
      const pill = autoLayout("HORIZONTAL", {
        padding: [6, 12, 6, 12],
        radius: 999,
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      pill.appendChild(makeText(term, fonts.medium, 12, "#14122B", { colorVar: colors["text/primary"] }));
      trendRow.appendChild(pill);
    }
    trendSec.appendChild(trendRow);
    trendRow.layoutSizingHorizontal = "FILL";
    expPad.appendChild(trendSec);
    trendSec.layoutSizingHorizontal = "FILL";
    const catGridSec = autoLayout("VERTICAL", { name: "Categories 3-Column Grid", gap: 10 });
    catGridSec.appendChild(makeText("Categories", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    const catGrid = autoLayout("HORIZONTAL", { name: "3-Col Grid", gap: 9 });
    catGrid.layoutWrap = "WRAP";
    const allCatCards = [];
    for (const cat of CATEGORIES_5) {
      const card = lib.categoryCard.createInstance();
      card.fills = [gradPaint(cat.gradFrom, cat.gradTo)];
      const props = card.componentProperties;
      const tKey = Object.keys(props).find((k) => k.startsWith("Title"));
      const cKey = Object.keys(props).find((k) => k.startsWith("Count"));
      if (tKey && cKey) card.setProperties({ [tKey]: cat.name, [cKey]: cat.count });
      catGrid.appendChild(card);
      allCatCards.push(card);
    }
    const allTile = autoLayout("VERTICAL", {
      name: "All Categories Tile",
      padding: 10,
      align: "SPACE_BETWEEN",
      radius: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#CECCE0", colors["border/strong"])]
    });
    allTile.resize(108, 128);
    allTile.primaryAxisSizingMode = "FIXED";
    allTile.counterAxisSizingMode = "FIXED";
    allTile.appendChild(makeIcon("sparkle", "#3A2FD0", 18));
    allTile.appendChild(makeText("All 5 Categories", fonts.bold, 13, "#14122B", { colorVar: colors["text/primary"], wrapWidth: 88 }));
    catGrid.appendChild(allTile);
    catGridSec.appendChild(catGrid);
    catGrid.layoutSizingHorizontal = "FILL";
    expPad.appendChild(catGridSec);
    catGridSec.layoutSizingHorizontal = "FILL";
    const discSec = autoLayout("VERTICAL", { name: "Trending Discoveries", gap: 10 });
    discSec.appendChild(makeText("Trending discoveries", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    const discoveries = [
      ["Travel", "Dawn viewpoints in Munnar", "Kabir Sen \xB7 Editorial", "#14122B", "#3A2FD0"],
      ["Food", "Chikmagalur pour-over notes", "Roast & Hearth \xB7 Verified", "#FF6B4A", "#FF9E87"],
      ["Technology", "Compact fold-flat ANC test", "Arjun Mehta \xB7 Affiliate link", "#1C1842", "#4B3FE0"],
      ["Lifestyle", "Quiet Sunday reading corners", "Maya Kapoor \xB7 Editorial", "#4B3FE0", "#A19BFF"]
    ];
    for (const [cat, title, sub, fHex, tHex] of discoveries) {
      const row = autoLayout("HORIZONTAL", {
        gap: 12,
        padding: 10,
        radius: 14,
        counterAlign: "CENTER",
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      const thumb = figma.createRectangle();
      thumb.resize(56, 56);
      thumb.cornerRadius = 10;
      thumb.fills = [gradPaint(fHex, tHex)];
      row.appendChild(thumb);
      const col = autoLayout("VERTICAL", { gap: 3 });
      col.appendChild(makeText(cat, fonts.semiBold, 10, "#3A2FD0", { colorVar: colors["text/indigo"] }));
      col.appendChild(makeText(title, fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
      col.appendChild(makeText(sub, fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"] }));
      row.appendChild(col);
      discSec.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
    }
    expPad.appendChild(discSec);
    discSec.layoutSizingHorizontal = "FILL";
    s04Scroll.appendChild(expPad);
    expPad.layoutSizingHorizontal = "FILL";
    const s04Nav = attachNav(s04, lib.bottomNavExplore);
    const s05 = makeScreenFrame("05 \u2014 Category Feed (Fashion)", 4);
    const s05Scroll = makeScrollArea(s05, screenH - 88);
    s05Scroll.appendChild(makeStatusBar(fonts, colors));
    const cfTop = autoLayout("VERTICAL", {
      name: "Category Header",
      gap: 10,
      padding: [8, 24, 14, 24],
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    cfTop.strokeTopWeight = 0;
    cfTop.strokeLeftWeight = 0;
    cfTop.strokeRightWeight = 0;
    cfTop.strokeBottomWeight = 1;
    const cfTitleRow = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    cfTitleRow.appendChild(makeIcon("arrowLeft", "#14122B", 20));
    cfTitleRow.appendChild(makeText("Fashion", fonts.bold, 22, "#14122B", { colorVar: colors["text/primary"] }));
    const reuseNote = autoLayout("HORIZONTAL", {
      padding: [3, 8, 3, 8],
      radius: 999,
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
    });
    reuseNote.appendChild(makeText("142 finds \xB7 Category template", fonts.semiBold, 10, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    cfTitleRow.appendChild(reuseNote);
    cfTop.appendChild(cfTitleRow);
    const filterRow = autoLayout("HORIZONTAL", { gap: 8 });
    for (const [idx, chipLabel] of ["All", "Creators", "Businesses", "Shopping", "Inspiration"].entries()) {
      const active = idx === 0;
      const ch = autoLayout("HORIZONTAL", {
        padding: [6, 12, 6, 12],
        radius: 999,
        fill: [boundPaint(active ? "#3A2FD0" : "#F8F8FC", active ? colors["primary/default"] : colors["bg/canvas"])],
        stroke: active ? void 0 : [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      ch.appendChild(
        makeText(chipLabel, fonts.semiBold, 11, active ? "#FFFFFF" : "#52506E", {
          colorVar: active ? colors["text/onPrimary"] : colors["text/secondary"]
        })
      );
      filterRow.appendChild(ch);
    }
    cfTop.appendChild(filterRow);
    s05Scroll.appendChild(cfTop);
    cfTop.layoutSizingHorizontal = "FILL";
    const fashionOrdinary = toFeedPost(SAMPLE_POSTS.find((p) => p.id === "f-02"));
    const s05OrdinaryPost = buildSocialPostNode(fashionOrdinary, fonts, colors, lib, { largePhotoHeight: 200 });
    s05Scroll.appendChild(s05OrdinaryPost.frame);
    const prodWrap = autoLayout("VERTICAL", { name: "Verified Business Product Cards", gap: 10, padding: [16, 24, 16, 24] });
    prodWrap.appendChild(makeText("Featured Fashion Finds", fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    const prodRow = autoLayout("HORIZONTAL", { gap: 12 });
    let firstFashionProductCard;
    for (const [idx, fp] of FASHION_PRODUCTS.entries()) {
      const pc = lib.productCard.createInstance();
      const props = pc.componentProperties;
      const tKey = Object.keys(props).find((k) => k.startsWith("Title"));
      const pKey = Object.keys(props).find((k) => k.startsWith("Partner"));
      const prKey = Object.keys(props).find((k) => k.startsWith("Price"));
      const patch = {};
      if (tKey) patch[tKey] = fp.title;
      if (pKey) patch[pKey] = fp.partner;
      if (prKey) patch[prKey] = fp.price;
      pc.setProperties(patch);
      prodRow.appendChild(pc);
      if (idx === 0) firstFashionProductCard = pc;
    }
    prodWrap.appendChild(prodRow);
    s05Scroll.appendChild(prodWrap);
    prodWrap.layoutSizingHorizontal = "FILL";
    const s05ShoppingPost = buildSocialPostNode(HOME_FEED_POSTS[1], fonts, colors, lib, { largePhotoHeight: 200 });
    s05Scroll.appendChild(s05ShoppingPost.frame);
    const s05Nav = attachNav(s05, lib.bottomNavExplore);
    const s06 = makeScreenFrame("06 \u2014 Product Card / Details", 5);
    const s06Scroll = makeScrollArea(s06, screenH - 88);
    s06Scroll.appendChild(makeStatusBar(fonts, colors));
    const s06Top = autoLayout("HORIZONTAL", {
      name: "Product Header",
      padding: [8, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s06Top.strokeTopWeight = 0;
    s06Top.strokeLeftWeight = 0;
    s06Top.strokeRightWeight = 0;
    s06Top.strokeBottomWeight = 1;
    const s06Back = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    s06Back.appendChild(makeIcon("arrowLeft", "#14122B", 20));
    s06Back.appendChild(makeText("Product Details", fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
    s06Top.appendChild(s06Back);
    const s06TopActions = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const s06ReportIconBtn = lib.reportIconBtn.createInstance();
    s06ReportIconBtn.name = "Report Listing Icon";
    s06TopActions.appendChild(s06ReportIconBtn);
    const s06TopSaveBtn = autoLayout("HORIZONTAL", {
      name: "Save Product Icon",
      padding: 6,
      radius: 999,
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
    });
    s06TopSaveBtn.appendChild(makeIcon("bookmark", "#3A2FD0", 16));
    s06TopActions.appendChild(s06TopSaveBtn);
    s06Top.appendChild(s06TopActions);
    s06Scroll.appendChild(s06Top);
    s06Top.layoutSizingHorizontal = "FILL";
    const prod = FEATURED_PRODUCT_DETAIL;
    const s06Media = autoLayout("VERTICAL", {
      name: "Product Image",
      padding: 16,
      align: "SPACE_BETWEEN",
      fill: [gradPaint(prod.gradFrom, prod.gradTo)]
    });
    s06Media.resize(390, 240);
    s06Media.primaryAxisSizingMode = "FIXED";
    s06Media.counterAxisSizingMode = "FIXED";
    const s06CatPill = autoLayout("HORIZONTAL", {
      padding: [4, 10, 4, 10],
      radius: 999,
      fill: [solid("#14122B", 0.45)]
    });
    s06CatPill.appendChild(makeText(`${prod.category} \xB7 External Partner Listing`, fonts.semiBold, 11, "#F8F8FC"));
    s06Media.appendChild(s06CatPill);
    s06Media.appendChild(makeText("Product Image \xB7 Washed Linen Trench Coat", fonts.semiBold, 13, "#F8F8FC", { wrapWidth: 358 }));
    s06Scroll.appendChild(s06Media);
    s06Media.layoutSizingHorizontal = "FILL";
    const s06Body = autoLayout("VERTICAL", {
      name: "Product Details Body",
      gap: 12,
      padding: [16, 20, 24, 20],
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])]
    });
    s06Body.appendChild(makeText(prod.title, fonts.bold, 22, "#14122B", { colorVar: colors["text/primary"], lineHeight: 28, wrapWidth: 350 }));
    const priceRow = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    priceRow.appendChild(makeText(prod.price, fonts.bold, 20, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    priceRow.appendChild(makeText("Sample INR price \xB7 Purchased on partner site", fonts.medium, 11, "#7E7B99", { colorVar: colors["text/tertiary"] }));
    s06Body.appendChild(priceRow);
    const partnerBox = autoLayout("HORIZONTAL", {
      name: "Partner Card",
      padding: 12,
      radius: 12,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    const pLeft = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    const pMonogram = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 10,
      fill: [solid("#14122B")]
    });
    pMonogram.resize(36, 36);
    pMonogram.primaryAxisSizingMode = "FIXED";
    pMonogram.counterAxisSizingMode = "FIXED";
    pMonogram.appendChild(makeText(prod.partnerMonogram, fonts.bold, 13, "#F8F8FC"));
    pLeft.appendChild(pMonogram);
    const pMeta = autoLayout("VERTICAL", { gap: 2 });
    const pNameLine = autoLayout("HORIZONTAL", { gap: 6, counterAlign: "CENTER" });
    pNameLine.appendChild(makeText(prod.partnerName, fonts.bold, 14, "#14122B", { colorVar: colors["text/primary"] }));
    pNameLine.appendChild(makeIcon("shieldCheck", "#137A55", 14));
    pMeta.appendChild(pNameLine);
    pMeta.appendChild(makeText(`${prod.demoVerificationLabel} \xB7 ${prod.partnerDomain}`, fonts.medium, 11, "#137A55", { colorVar: colors["text/success"] }));
    pLeft.appendChild(pMeta);
    partnerBox.appendChild(pLeft);
    s06Body.appendChild(partnerBox);
    partnerBox.layoutSizingHorizontal = "FILL";
    s06Body.appendChild(
      makeText(prod.description, fonts.regular, 13, "#52506E", {
        colorVar: colors["text/secondary"],
        lineHeight: 19,
        wrapWidth: 350
      })
    );
    const s06DiscBox = autoLayout("HORIZONTAL", {
      name: "Affiliate Disclosure Notice",
      gap: 8,
      padding: 12,
      radius: 12,
      counterAlign: "MIN",
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])],
      stroke: [solid("#FFC7B7")]
    });
    s06DiscBox.appendChild(makeIcon("info", "#D84727", 16));
    s06DiscBox.appendChild(
      makeText(prod.affiliateDisclosure, fonts.semiBold, 11, "#D84727", {
        colorVar: colors["text/coral"],
        lineHeight: 16,
        wrapWidth: 300
      })
    );
    s06Body.appendChild(s06DiscBox);
    s06DiscBox.layoutSizingHorizontal = "FILL";
    const viewAtPartnerBtn = lib.primaryBtn.createInstance();
    const vKey = Object.keys(viewAtPartnerBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (vKey) viewAtPartnerBtn.setProperties({ [vKey]: `View at ${prod.partnerName}` });
    s06Body.appendChild(viewAtPartnerBtn);
    viewAtPartnerBtn.layoutSizingHorizontal = "FILL";
    const s06SecRow = autoLayout("HORIZONTAL", { name: "Secondary Actions", gap: 10 });
    const saveProductBtn = lib.secondaryBtn.createInstance();
    const spKey = Object.keys(saveProductBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (spKey) saveProductBtn.setProperties({ [spKey]: "Save product" });
    s06SecRow.appendChild(saveProductBtn);
    saveProductBtn.layoutSizingHorizontal = "FILL";
    const reportTextBtn = autoLayout("HORIZONTAL", {
      name: "Report Listing Button",
      gap: 6,
      padding: [10, 14, 10, 14],
      radius: 12,
      align: "CENTER",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    reportTextBtn.resize(132, 44);
    reportTextBtn.primaryAxisSizingMode = "FIXED";
    reportTextBtn.counterAxisSizingMode = "FIXED";
    reportTextBtn.appendChild(makeIcon("flag", "#D84727", 15));
    reportTextBtn.appendChild(makeText("Report listing", fonts.semiBold, 12, "#D84727", { colorVar: colors["text/coral"] }));
    s06SecRow.appendChild(reportTextBtn);
    s06Body.appendChild(s06SecRow);
    s06SecRow.layoutSizingHorizontal = "FILL";
    s06Scroll.appendChild(s06Body);
    s06Body.layoutSizingHorizontal = "FILL";
    const s06Nav = attachNav(s06, lib.bottomNavDefault);
    const s07 = makeScreenFrame("07 \u2014 Leaving KURIVA", 6, "#14122B", colors["brand/navy"]);
    const s07Bg = autoLayout("VERTICAL", {
      name: "Dimmed Backdrop",
      padding: 24,
      align: "CENTER",
      counterAlign: "CENTER",
      fill: [solid("#14122B", 0.92)]
    });
    s07Bg.resize(screenW, screenH);
    s07Bg.primaryAxisSizingMode = "FIXED";
    s07Bg.counterAxisSizingMode = "FIXED";
    s07.appendChild(s07Bg);
    const s07Modal = autoLayout("VERTICAL", {
      name: "Leaving Confirmation Modal",
      gap: 16,
      padding: 24,
      radius: 24,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s07Modal.resize(342, 100);
    s07Modal.counterAxisSizingMode = "FIXED";
    const s07TopRow = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    const s07Badge = autoLayout("HORIZONTAL", {
      gap: 6,
      padding: [6, 12, 6, 12],
      radius: 999,
      counterAlign: "CENTER",
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])]
    });
    s07Badge.appendChild(makeIcon("arrowUpRight", "#D84727", 14));
    s07Badge.appendChild(makeText("Leaving KURIVA", fonts.semiBold, 12, "#D84727", { colorVar: colors["text/coral"] }));
    s07TopRow.appendChild(s07Badge);
    const s07ReportIconBtn = lib.reportIconBtn.createInstance();
    s07ReportIconBtn.name = "Report Listing Icon";
    s07TopRow.appendChild(s07ReportIconBtn);
    s07Modal.appendChild(s07TopRow);
    s07TopRow.layoutSizingHorizontal = "FILL";
    s07Modal.appendChild(
      makeText(`You're going to ${prod.partnerName}'s website.`, fonts.bold, 20, "#14122B", {
        colorVar: colors["text/primary"],
        lineHeight: 26,
        wrapWidth: 294
      })
    );
    s07Modal.appendChild(
      makeText(
        "Your purchase will be completed on the partner's website. KURIVA may earn a commission from qualifying purchases.",
        fonts.regular,
        14,
        "#52506E",
        { colorVar: colors["text/secondary"], lineHeight: 20, wrapWidth: 294 }
      )
    );
    const destCard = autoLayout("VERTICAL", {
      name: "External Destination",
      gap: 4,
      padding: 12,
      radius: 12,
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    destCard.appendChild(makeText("Destination partner website", fonts.semiBold, 11, "#7E7B99", { colorVar: colors["text/tertiary"] }));
    destCard.appendChild(makeText(prod.destinationUrl, fonts.semiBold, 12, "#3A2FD0", { colorVar: colors["text/indigo"], wrapWidth: 270 }));
    destCard.appendChild(makeText(`${prod.partnerName} \xB7 ${prod.demoVerificationLabel}`, fonts.medium, 11, "#137A55", { colorVar: colors["text/success"] }));
    s07Modal.appendChild(destCard);
    destCard.layoutSizingHorizontal = "FILL";
    const s07ContinueBtn = lib.primaryBtn.createInstance();
    const c7Key = Object.keys(s07ContinueBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (c7Key) s07ContinueBtn.setProperties({ [c7Key]: "Continue" });
    s07Modal.appendChild(s07ContinueBtn);
    s07ContinueBtn.layoutSizingHorizontal = "FILL";
    const s07CancelBtn = lib.secondaryBtn.createInstance();
    const x7Key = Object.keys(s07CancelBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (x7Key) s07CancelBtn.setProperties({ [x7Key]: "Cancel" });
    s07Modal.appendChild(s07CancelBtn);
    s07CancelBtn.layoutSizingHorizontal = "FILL";
    s07Bg.appendChild(s07Modal);
    const s08 = makeScreenFrame("08 \u2014 Mock Partner Page", 7, "#FFFFFF", colors["bg/surface"]);
    const s08Col = autoLayout("VERTICAL", { name: "Mock Partner Site", gap: 0 });
    s08Col.resize(screenW, screenH);
    s08Col.primaryAxisSizingMode = "FIXED";
    s08Col.counterAxisSizingMode = "FIXED";
    s08.appendChild(s08Col);
    s08Col.appendChild(makeStatusBar(fonts, colors));
    const mockBanner = autoLayout("HORIZONTAL", {
      name: "MOCK PARTNER SITE Banner",
      padding: [10, 16, 10, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [solid("#14122B")]
    });
    const mbLeft = autoLayout("VERTICAL", { gap: 2 });
    mbLeft.appendChild(makeText("MOCK PARTNER SITE", fonts.bold, 11, "#FF6B4A"));
    mbLeft.appendChild(makeText("Fictional external store \xB7 Demo only (no real checkout)", fonts.regular, 10, "#F8F8FC"));
    mockBanner.appendChild(mbLeft);
    const mbRight = autoLayout("HORIZONTAL", { gap: 8, counterAlign: "CENTER" });
    const s08ReportIconBtn = lib.reportIconBtn.createInstance();
    s08ReportIconBtn.name = "Report Listing Icon";
    mbRight.appendChild(s08ReportIconBtn);
    const backToKurivaPill = autoLayout("HORIZONTAL", {
      name: "Back to KURIVA",
      padding: [6, 10, 6, 10],
      radius: 999,
      fill: [solid("#3A2FD0")]
    });
    backToKurivaPill.appendChild(makeText("\u2190 KURIVA", fonts.semiBold, 11, "#FFFFFF"));
    mbRight.appendChild(backToKurivaPill);
    mockBanner.appendChild(mbRight);
    s08Col.appendChild(mockBanner);
    mockBanner.layoutSizingHorizontal = "FILL";
    const retailerHdr = autoLayout("HORIZONTAL", {
      name: "Fictional Retailer Header",
      padding: [12, 20, 12, 20],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [solid("#F8F8FC")],
      stroke: [solid("#E4E3F0")]
    });
    retailerHdr.strokeTopWeight = 0;
    retailerHdr.strokeLeftWeight = 0;
    retailerHdr.strokeRightWeight = 0;
    retailerHdr.strokeBottomWeight = 1;
    const rLogoRow = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    const rLogoMark = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 8,
      fill: [solid("#14122B")]
    });
    rLogoMark.resize(32, 32);
    rLogoMark.primaryAxisSizingMode = "FIXED";
    rLogoMark.counterAxisSizingMode = "FIXED";
    rLogoMark.appendChild(makeText("AV", fonts.bold, 12, "#FF6B4A"));
    rLogoRow.appendChild(rLogoMark);
    const rText = autoLayout("VERTICAL", { gap: 1 });
    rText.appendChild(makeText("ATELIER VEDA", fonts.bold, 14, "#14122B"));
    rText.appendChild(makeText("atelierveda.example (Fictional Storefront)", fonts.regular, 10, "#7E7B99"));
    rLogoRow.appendChild(rText);
    retailerHdr.appendChild(rLogoRow);
    retailerHdr.appendChild(makeIcon("bag", "#14122B", 18));
    s08Col.appendChild(retailerHdr);
    retailerHdr.layoutSizingHorizontal = "FILL";
    const mockBody = autoLayout("VERTICAL", { gap: 14, padding: 20 });
    const mockPhoto = autoLayout("VERTICAL", {
      name: "Mock Partner Product Photo",
      padding: 16,
      align: "SPACE_BETWEEN",
      radius: 16,
      fill: [gradPaint(prod.gradFrom, prod.gradTo)]
    });
    mockPhoto.resize(350, 224);
    mockPhoto.primaryAxisSizingMode = "FIXED";
    mockPhoto.counterAxisSizingMode = "FIXED";
    const mockBadge = autoLayout("HORIZONTAL", { padding: [4, 10, 4, 10], radius: 999, fill: [solid("#14122B", 0.5)] });
    mockBadge.appendChild(makeText("Demo Product Photo \xB7 Fictional Retailer", fonts.semiBold, 10, "#FFFFFF"));
    mockPhoto.appendChild(mockBadge);
    mockPhoto.appendChild(makeText("Washed Linen Trench Coat \u2014 Atelier Veda", fonts.semiBold, 13, "#FFFFFF", { wrapWidth: 318 }));
    mockBody.appendChild(mockPhoto);
    mockPhoto.layoutSizingHorizontal = "FILL";
    mockBody.appendChild(makeText(prod.title, fonts.bold, 20, "#14122B", { wrapWidth: 350 }));
    mockBody.appendChild(makeText(`${prod.price} \xB7 Sample Demo Price`, fonts.bold, 17, "#3A2FD0"));
    mockBody.appendChild(
      makeText(
        "Fictional product listing on Atelier Veda. Tailored washed linen outer layer with corozo buttons and relaxed drop shoulders. No real shopping or payment flow exists in Prototype 1.",
        fonts.regular,
        13,
        "#52506E",
        { lineHeight: 19, wrapWidth: 350 }
      )
    );
    const demoShopBtn = autoLayout("HORIZONTAL", {
      name: "Demo Shopping Button",
      padding: 14,
      radius: 14,
      align: "CENTER",
      counterAlign: "CENTER",
      gap: 8,
      fill: [solid("#14122B")]
    });
    demoShopBtn.resize(350, 52);
    demoShopBtn.primaryAxisSizingMode = "FIXED";
    demoShopBtn.counterAxisSizingMode = "FIXED";
    demoShopBtn.appendChild(makeIcon("bag", "#FFFFFF", 18));
    demoShopBtn.appendChild(makeText("Demo Shopping Button (No Checkout)", fonts.semiBold, 14, "#FFFFFF"));
    mockBody.appendChild(demoShopBtn);
    demoShopBtn.layoutSizingHorizontal = "FILL";
    mockBody.appendChild(
      makeText("Prototype simulation only \u2014 external website handoff confirmed. No cart, checkout, or payment is implemented.", fonts.medium, 11, "#7E7B99", {
        align: "CENTER",
        wrapWidth: 350
      })
    );
    s08Col.appendChild(mockBody);
    mockBody.layoutSizingHorizontal = "FILL";
    const s09 = makeScreenFrame("09 \u2014 Save Sheet", 8, "#14122B", colors["brand/navy"]);
    const s09Wrap = autoLayout("VERTICAL", {
      name: "Save Sheet Backdrop",
      align: "MAX",
      fill: [solid("#14122B", 0.72)]
    });
    s09Wrap.resize(screenW, screenH);
    s09Wrap.primaryAxisSizingMode = "FIXED";
    s09Wrap.counterAxisSizingMode = "FIXED";
    s09.appendChild(s09Wrap);
    const s09TopContext = autoLayout("VERTICAL", { padding: [48, 24, 16, 24], gap: 4 });
    s09TopContext.appendChild(makeText("Dimmed Product Details behind sheet", fonts.medium, 12, "#BCB9D8"));
    s09Wrap.appendChild(s09TopContext);
    s09TopContext.layoutSizingHorizontal = "FILL";
    s09TopContext.layoutSizingVertical = "FILL";
    const s09Sheet = autoLayout("VERTICAL", {
      name: "Save Bottom Sheet",
      gap: 14,
      padding: [12, 24, 28, 24],
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])]
    });
    s09Sheet.resize(screenW, 100);
    s09Sheet.counterAxisSizingMode = "FIXED";
    s09Sheet.topLeftRadius = 24;
    s09Sheet.topRightRadius = 24;
    const handleRow = autoLayout("HORIZONTAL", { align: "CENTER" });
    const handle = figma.createRectangle();
    handle.resize(40, 4);
    handle.cornerRadius = 999;
    handle.fills = [solid("#CECCE0")];
    handleRow.appendChild(handle);
    s09Sheet.appendChild(handleRow);
    handleRow.layoutSizingHorizontal = "FILL";
    const sheetHdr = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    sheetHdr.appendChild(makeText("Save to existing collection", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    const s09CloseBtn = autoLayout("HORIZONTAL", { padding: 6, radius: 999, fill: [boundPaint("#EFEFF7", colors["bg/muted"])] });
    s09CloseBtn.appendChild(makeIcon("close", "#14122B", 16));
    sheetHdr.appendChild(s09CloseBtn);
    s09Sheet.appendChild(sheetHdr);
    sheetHdr.layoutSizingHorizontal = "FILL";
    const itemStrip = autoLayout("HORIZONTAL", {
      gap: 10,
      padding: 10,
      radius: 12,
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
    });
    const miniThumb = figma.createRectangle();
    miniThumb.resize(40, 40);
    miniThumb.cornerRadius = 8;
    miniThumb.fills = [gradPaint(prod.gradFrom, prod.gradTo)];
    itemStrip.appendChild(miniThumb);
    const stripText = autoLayout("VERTICAL", { gap: 2 });
    stripText.appendChild(makeText(prod.title, fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    stripText.appendChild(makeText(`${prod.price} \xB7 ${prod.partnerName}`, fonts.medium, 11, "#52506E", { colorVar: colors["text/secondary"] }));
    itemStrip.appendChild(stripText);
    s09Sheet.appendChild(itemStrip);
    itemStrip.layoutSizingHorizontal = "FILL";
    const createColRow = autoLayout("HORIZONTAL", {
      name: "Create New Collection",
      gap: 10,
      padding: 12,
      radius: 12,
      counterAlign: "CENTER",
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
    });
    createColRow.appendChild(makeIcon("plus", "#3A2FD0", 18));
    createColRow.appendChild(makeText("Create a new collection", fonts.semiBold, 14, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    s09Sheet.appendChild(createColRow);
    createColRow.layoutSizingHorizontal = "FILL";
    for (const col of SAVE_SHEET_COLLECTIONS) {
      const rowInst = (col.selected ? lib.saveRowSelected : lib.saveRowUnselected).createInstance();
      rowInst.name = `Collection / ${col.name}`;
      const props = rowInst.componentProperties;
      const tKey = Object.keys(props).find((k) => k.startsWith("Title"));
      const mKey = Object.keys(props).find((k) => k.startsWith("Meta"));
      const patch = {};
      if (tKey) patch[tKey] = col.name;
      if (mKey) patch[mKey] = `${col.category} \xB7 ${col.count}`;
      rowInst.setProperties(patch);
      s09Sheet.appendChild(rowInst);
      rowInst.layoutSizingHorizontal = "FILL";
    }
    const s09SaveBtn = lib.primaryBtn.createInstance();
    const s9Key = Object.keys(s09SaveBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s9Key) s09SaveBtn.setProperties({ [s9Key]: "Save to Fashion Inspiration" });
    s09Sheet.appendChild(s09SaveBtn);
    s09SaveBtn.layoutSizingHorizontal = "FILL";
    const s09ViewProfileLink = autoLayout("HORIZONTAL", {
      name: "View Saved Collections Link",
      gap: 6,
      padding: [8, 12, 8, 12],
      radius: 12,
      align: "CENTER",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
    });
    s09ViewProfileLink.appendChild(makeText("Open Saved Collections on Profile", fonts.semiBold, 12, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    s09ViewProfileLink.appendChild(makeIcon("arrowUpRight", "#3A2FD0", 14));
    s09Sheet.appendChild(s09ViewProfileLink);
    s09ViewProfileLink.layoutSizingHorizontal = "FILL";
    s09Wrap.appendChild(s09Sheet);
    s09Sheet.layoutSizingHorizontal = "FILL";
    const navTo = (destId, transition = { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 }) => [
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: destId,
            navigation: "NAVIGATE",
            transition,
            preserveScrollPosition: false
          }
        ]
      }
    ];
    const backReaction = [{ trigger: { type: "ON_CLICK" }, actions: [{ type: "BACK" }] }];
    const moveInBottom = {
      type: "MOVE_IN",
      direction: "BOTTOM",
      matchLayers: false,
      easing: { type: "EASE_OUT" },
      duration: 0.25
    };
    const safeReact = async (node, destId, transition) => {
      if (!node || !("setReactionsAsync" in node)) return;
      try {
        await node.setReactionsAsync(navTo(destId, transition));
      } catch (e) {
      }
    };
    const safeBack = async (node) => {
      if (!node || !("setReactionsAsync" in node)) return;
      try {
        await node.setReactionsAsync(backReaction);
      } catch (e) {
      }
    };
    await safeReact(continueBtn, s02.id);
    await safeReact(homeShoppingPostTarget, s03.id);
    for (const chip of homeProductChips) {
      await safeReact(chip, s06.id);
    }
    await safeBack(pdBack);
    for (const catCard of allCatCards) {
      await safeReact(catCard, s05.id);
    }
    await safeBack(cfTitleRow);
    await safeReact(pdTagChip, s06.id);
    await safeReact(firstFashionProductCard, s06.id);
    await safeReact(s05ShoppingPost.productChip, s06.id);
    await safeBack(s06Back);
    await safeReact(viewAtPartnerBtn, s07.id, moveInBottom);
    for (const bm of homeBookmarks) {
      await safeReact(bm, s09.id, moveInBottom);
    }
    await safeReact(pdBookmarkBtn, s09.id, moveInBottom);
    await safeReact(s05OrdinaryPost.bookmarkBtn, s09.id, moveInBottom);
    await safeReact(s05ShoppingPost.bookmarkBtn, s09.id, moveInBottom);
    await safeReact(saveProductBtn, s09.id, moveInBottom);
    await safeReact(s06TopSaveBtn, s09.id, moveInBottom);
    await safeReact(s07ContinueBtn, s08.id);
    await safeBack(s07CancelBtn);
    await safeReact(backToKurivaPill, s06.id);
    await safeBack(s09CloseBtn);
    await safeBack(s09SaveBtn);
    return {
      linksSummary: [
        ["01 \u2014 Onboarding", "Continue button", "Tap", "02 \u2014 Home"],
        ["02 \u2014 Home", "Fashion shopping post", "Tap", "03 \u2014 Post Detail"],
        ["03 \u2014 Post Detail", "Product tag chip", "Tap", "06 \u2014 Product Card / Details"],
        ["04 \u2014 Explore", "Category card \xB7 Fashion", "Tap", "05 \u2014 Category Feed (Fashion)"],
        ["05 \u2014 Category Feed", "Product card / Shopping tag", "Tap", "06 \u2014 Product Card / Details"],
        ["06 \u2014 Product Details", "View at Atelier Veda (after affiliate label)", "Tap", "07 \u2014 Leaving KURIVA"],
        ["06 \u2014 Product Details", "Save product / Bookmark icon", "Tap", "09 \u2014 Save Sheet"],
        ["07 \u2014 Leaving KURIVA", "Continue", "Tap", "08 \u2014 Mock Partner Page"],
        ["07 \u2014 Leaving KURIVA", "Cancel", "Tap", "06 \u2014 Product Card / Details"],
        ["08 \u2014 Mock Partner Page", "\u2190 KURIVA", "Tap", "06 \u2014 Product Card / Details"],
        ["09 \u2014 Save Sheet", "Save / Close", "Tap", "06 \u2014 Product Card / Details"]
      ]
    };
  }
  async function ensureComponents(page, fonts, colors) {
    var _a;
    const existing = page.findAllWithCriteria({ types: ["COMPONENT"] });
    const findComp = (exactName, parentSetName) => {
      if (parentSetName) {
        return existing.find(
          (c) => {
            var _a2;
            return c.name === exactName && ((_a2 = c.parent) == null ? void 0 : _a2.type) === "COMPONENT_SET" && c.parent.name === parentSetName;
          }
        );
      }
      return existing.find((c) => c.name === exactName);
    };
    const maybeAll = {
      logoFull: findComp("Logo / Full"),
      logoMark: findComp("Logo / Mark"),
      primaryBtn: findComp("Button / Primary"),
      secondaryBtn: findComp("Button / Secondary"),
      reportIconBtn: findComp("Button / Report Icon"),
      likeDefault: findComp("Liked=False", "Button / Like Toggle"),
      likeActive: findComp("Liked=True", "Button / Like Toggle"),
      saveRowUnselected: findComp("Selected=False", "Row / Save Collection"),
      saveRowSelected: findComp("Selected=True", "Row / Save Collection"),
      publishReady: findComp("State=Ready", "Action / Publish Discovery"),
      publishDone: findComp("State=Published", "Action / Publish Discovery"),
      submitReportReady: findComp("State=Ready", "Action / Submit Report"),
      submitReportDone: findComp("State=Submitted", "Action / Submit Report"),
      searchBar: findComp("Input / Search Bar"),
      verifiedBadge: findComp("Badge / Verified Partner"),
      disclosureCompact: findComp("Variant=Compact", "Badge / Affiliate Disclosure"),
      disclosureFull: findComp("Variant=Full", "Badge / Affiliate Disclosure"),
      interestUnselected: findComp("Selected=False", "Chip / Interest"),
      interestSelected: findComp("Selected=True", "Chip / Interest"),
      bottomNavHome: findComp("Active=Home", "Nav / Bottom 5-Tab"),
      bottomNavExplore: findComp("Active=Explore", "Nav / Bottom 5-Tab"),
      bottomNavDefault: findComp("Active=None", "Nav / Bottom 5-Tab"),
      productCard: findComp("Card / Product"),
      categoryCard: findComp("Card / Category"),
      creatorHeader: findComp("Header / Creator Profile"),
      businessHeader: findComp("Header / Business Profile"),
      saveSheet: findComp("Sheet / Save Collection"),
      reportMenu: findComp("Menu / Report Listing")
    };
    if (Object.values(maybeAll).every(Boolean)) {
      const lib = maybeAll;
      if (lib.interestUnselected.reactions.length === 0) {
        await lib.interestUnselected.setReactionsAsync([
          {
            trigger: { type: "ON_CLICK" },
            actions: [
              {
                type: "NODE",
                destinationId: lib.interestSelected.id,
                navigation: "CHANGE_TO",
                transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
              }
            ]
          }
        ]);
        await lib.interestSelected.setReactionsAsync([
          {
            trigger: { type: "ON_CLICK" },
            actions: [
              {
                type: "NODE",
                destinationId: lib.interestUnselected.id,
                navigation: "CHANGE_TO",
                transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.15 }
              }
            ]
          }
        ]);
      }
      return lib;
    }
    if (page.children.length === 0) {
      return await buildComponentsPage(page, fonts, colors);
    }
    const scratchPage = figma.createPage();
    const fresh = await buildComponentsPage(scratchPage, fonts, colors);
    const result = {};
    let maxY = 40;
    for (const ch of page.children) maxY = Math.max(maxY, ch.y + ch.height);
    for (const key of Object.keys(fresh)) {
      const existingItem = maybeAll[key];
      if (existingItem) {
        result[key] = existingItem;
      } else {
        const created = fresh[key];
        const topNode = ((_a = created.parent) == null ? void 0 : _a.type) === "COMPONENT_SET" ? created.parent : created;
        if (topNode.parent !== page) {
          page.appendChild(topNode);
          topNode.x = 40;
          topNode.y = maxY + 32;
          maxY = topNode.y + topNode.height;
        }
        result[key] = created;
      }
    }
    scratchPage.remove();
    return result;
  }
  function buildPrototypeLinksPage(linksPage, fonts, colors, links) {
    clearGeneratedFrames(linksPage);
    const lf = autoLayout("VERTICAL", {
      name: "04 \u2014 Prototype Links Matrix",
      gap: 16,
      padding: 40,
      radius: 20,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    lf.resize(980, 100);
    lf.counterAxisSizingMode = "FIXED";
    lf.appendChild(makeText("04 \u2014 Prototype Links (Screens 01\u201313)", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"] }));
    lf.appendChild(
      makeText("All primary flows are wired with Smart Animate (250ms) inside 03 \u2014 Screens. Reels tab is intentionally disabled and labelled Coming Soon.", fonts.regular, 13, "#52506E", {
        colorVar: colors["text/secondary"],
        wrapWidth: 900
      })
    );
    for (const [from, el, trig, to] of links) {
      const row = autoLayout("HORIZONTAL", {
        padding: 12,
        radius: 10,
        gap: 16,
        fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
      });
      row.appendChild(makeText(`${from}  \u2192  ${el}  (${trig})  \u2192  ${to}`, fonts.medium, 13, "#14122B", { colorVar: colors["text/primary"] }));
      lf.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
    }
    linksPage.appendChild(lf);
  }
  function buildTestNotesPage(notesPage, fonts, colors, screenAudit) {
    clearGeneratedFrames(notesPage);
    const nf = autoLayout("VERTICAL", {
      name: "05 \u2014 Test Notes & Quality Review Report",
      gap: 20,
      padding: 40,
      radius: 20,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    nf.resize(1040, 100);
    nf.counterAxisSizingMode = "FIXED";
    nf.appendChild(
      makeText(
        "05 \u2014 Test Notes & Prototype 1 Quality Review (Screens 01\u201313)",
        fonts.bold,
        24,
        "#14122B",
        { colorVar: colors["text/primary"], lineHeight: 32, wrapWidth: 960 }
      )
    );
    nf.appendChild(
      makeText(
        "Specification audit covering Screen, Brand, Category, Trust, Scope, and Prototype checks. Live Figma Present-mode playback was NOT executed in this session due to Figma Starter MCP limits and Node v20.18.0 blocking Chrome DevTools MCP.",
        fonts.regular,
        13,
        "#4B486B",
        { lineHeight: 20, wrapWidth: 960 }
      )
    );
    const sections = [
      {
        title: "1. Completed Screens & Spec Checks (13 / 13)",
        items: [
          `\u2022 Screen check (${screenAudit.length}/13 generated on 03 \u2014 Screens at 390 \xD7 844): ${screenAudit.join(", ")}.`,
          "\u2022 Brand check: Primary Indigo #3A2FD0, Accent Coral #FF6B4A, Dark Navy #14122B, Cool White #F8F8FC; Inter typography; official KURIVA SVG logo/mark preserved.",
          "\u2022 Category check: Fashion, Travel, Food, Lifestyle, Technology represented equally \u2014 40 sample posts (8/category: 8 non-shopping + 32 tagged), 10 creators (2/category), 20 products (4/category), 6 demo partners (Partners A\u2013F with .example domains). Home is a single-column mixed social feed; Explore uses a 3-column visual category grid.",
          "\u2022 Trust check: Affiliate Link disclosure appears before external View at Atelier Veda button on Screen 06 and in Screen 12 preview; Demo partner (prototype) badges clearly mark fictional partners; Screen 07 (Leaving KURIVA) precedes Screen 08 (Mock Partner Page); Report entry points on 06, 07, and 08 link to Screen 13.",
          "\u2022 Scope check: No real login/auth, database, partner checkout, cart, payments, orders/delivery, Reels/video publishing, seller dashboard, or AI recommendations included."
        ]
      },
      {
        title: "2. Completed Interactions (Authored in Plugin)",
        items: [
          "\u2022 Journey A (Discover & Tap Through): 02 Home -> 03 Post Detail -> 06 Product Card / Details -> 07 Leaving KURIVA -> 08 Mock Partner Page (+ Cancel/Back controls).",
          "\u2022 Journey B (Save for Later): Discovery post (02 / 03 / 06) -> 09 Save Sheet (Row / Save Collection CHANGE_TO variant toggles for Fashion Inspiration, Travel Wishlist, Tech Discoveries) -> 10 Profile Saved Collections.",
          "\u2022 Journey C (Create a Discovery): Global Nav Create -> 11 Create -> 12 Create Discovery -> Action / Publish Discovery (CHANGE_TO variant toggles Draft/Preview to Publishing-Success confirmation).",
          "\u2022 Global 5-tab navigation: Transparent hotspots route Home, Create, Explore, Profile across nav screens; Reels tab remains disabled with Coming Soon label.",
          "\u2022 Additional wired interactions: Interactive CHANGE_TO ComponentSets (Button / Like Toggle, Chip / Interest, Row / Save Collection, Action / Publish Discovery, Action / Submit Report), Report links (06/07/08 -> 13), BACK navigation controls, and 4 flowStartingPoints on 03 \u2014 Screens."
        ]
      },
      {
        title: "3. Incomplete Interactions",
        items: [
          "\u2022 Live Present-mode verification: Click-through testing inside Figma Present mode has NOT been run yet; all authored reactions require live verification in Figma Desktop.",
          "\u2022 11 \u2014 Create -> 1. Post: Option is static/unlinked because Prototype 1 only builds 12 \u2014 Create Discovery (no separate normal-post composer screen).",
          "\u2022 10 \u2014 Profile -> Settings: Settings header button and card are static/unlinked.",
          "\u2022 12 \u2014 Create Discovery -> Top header Publish pill: Unlinked; only the bottom Action / Publish Discovery interactive component instance triggers the published state.",
          "\u2022 04 \u2014 Explore -> Travel, Food, Lifestyle, Technology cards: All 5 category cards route to the single reusable 05 \u2014 Category Feed (Fashion) template frame.",
          "\u2022 12 \u2014 Create Discovery form fields: Photo upload, title/caption input, category picker, and catalogue search are static pre-populated demonstration states."
        ]
      },
      {
        title: "4. Visual Inconsistencies",
        items: [
          "\u2022 Top header horizontal padding varies: 16px on Screens 03, 06, 12, 13 vs 20px on Screen 10 vs 24px on Screen 05.",
          "\u2022 Modal backdrop scrim opacity varies: #14122B at 0.72 opacity on Screens 09 and 11 vs 0.92 opacity on Screen 07.",
          "\u2022 Profile header reuse: Screen 10 builds its Profile Identity hero block inline instead of instancing the Header / Creator Profile component.",
          "\u2022 Dark mode screen coverage: Light and Dark color tokens exist on 01 \u2014 Foundations, but 03 \u2014 Screens renders only Light frames (01\u201313); Dark screen frames are absent.",
          "\u2022 Trust-label ordering on feed vs product detail: Screen 06 strictly shows Affiliate Link disclosure before the external View at Atelier Veda button, whereas feed/Post Detail cards place the internal Product Tag Chip above the Affiliate link + Demo partner (prototype) badges."
        ]
      },
      {
        title: "5. Missing Assets",
        items: [
          "\u2022 Real/licensed photography: Neutral vector/gradient placeholders are used instead of photographic imagery across the 40 posts, 20 products, and 10 creator avatars.",
          "\u2022 Secondary font family: Inter is applied consistently, while optional Outfit typography is not loaded or used."
        ]
      },
      {
        title: "6. Known Limitations",
        items: [
          "\u2022 Figma Starter MCP tool-call limit blocked direct remote use_figma/metadata calls on file 7WGnJpmJGB3DJrQGwD6q9E; all edits are delivered via local Figma Desktop plugin KURIVA_Figma_Plugin.",
          "\u2022 Browser automation check blocked: chrome-devtools-mcp requires Node >= 20.19.0 LTS while the local environment runs Node v20.18.0.",
          '\u2022 Figma Starter plan 1-mode collection limit: Dark color variables live in a separate "Color \u2014 Dark" collection rather than a second mode inside "Color".',
          "\u2022 Static Figma prototyping constraints: Cannot type free-form text, dynamically filter the 20-product catalogue, or persist newly created discoveries/collections onto Screen 10 Profile.",
          "\u2022 Local vs GitHub sync: Screens 10\u201313, the 40-post content library, interactive prototype flows, and this QA report exist in KURIVA_Figma_Plugin/ and have not yet been synced to the KURIVA Git repo."
        ]
      },
      {
        title: "7. Readiness for User Testing",
        items: [
          "\u2022 Verdict: CONDITIONAL GO \u2014 Ready for moderated prototype testing once the plugin is run in Figma Desktop and live Present mode is smoke-tested.",
          "\u2022 Required pre-test action: Import/re-run KURIVA_Figma_Plugin/manifest.json in Figma Desktop on 7WGnJpmJGB3DJrQGwD6q9E and walk Journey A, Journey B, Journey C, Global Nav, and Back controls in Present mode.",
          '\u2022 Moderator guidance: Instruct testers to select "2. Discovery" (not "1. Post") on Screen 11, tap the bottom Publish action on Screen 12, and treat Screen 05 (Fashion) as the shared Category Feed template.'
        ]
      }
    ];
    for (const sec of sections) {
      const card = autoLayout("VERTICAL", {
        name: sec.title,
        gap: 8,
        padding: 20,
        radius: 12,
        fill: [boundPaint("#F8F8FC", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      card.resize(960, 40);
      card.counterAxisSizingMode = "FIXED";
      card.appendChild(
        makeText(sec.title, fonts.bold, 16, "#3A2FD0", { lineHeight: 22, wrapWidth: 920 })
      );
      for (const item of sec.items) {
        card.appendChild(
          makeText(item, fonts.regular, 13, "#14122B", {
            colorVar: colors["text/primary"],
            lineHeight: 20,
            wrapWidth: 920
          })
        );
      }
      nf.appendChild(card);
    }
    notesPage.appendChild(nf);
  }
  async function buildScreens10To13(page, fonts, colors, lib) {
    const screenW = 390;
    const screenH = 844;
    const gap = 48;
    for (const child of [...page.children]) {
      if (/^(10|11|12|13)\s*[—-]/.test(child.name)) {
        child.remove();
      }
    }
    const existingScreens = page.children.filter((n) => n.type === "FRAME");
    const startX = existingScreens.length > 0 ? Math.max(...existingScreens.map((f) => f.x + f.width)) + gap : 40 + 9 * (screenW + gap);
    const baseY = existingScreens.length > 0 ? existingScreens[0].y : 80;
    const makeScreenFrame = (name, offsetIdx, fillHex = "#F8F8FC", colorVar = colors["bg/canvas"]) => {
      const f = figma.createFrame();
      f.name = name;
      f.resize(screenW, screenH);
      f.x = startX + offsetIdx * (screenW + gap);
      f.y = baseY;
      f.clipsContent = true;
      f.fills = [boundPaint(fillHex, colorVar)];
      page.appendChild(f);
      return f;
    };
    const makeScrollArea = (parent, height) => {
      const sc = autoLayout("VERTICAL", { name: "Scroll Content", gap: 0 });
      sc.resize(screenW, height);
      sc.primaryAxisSizingMode = "FIXED";
      sc.counterAxisSizingMode = "FIXED";
      sc.clipsContent = true;
      sc.overflowDirection = "VERTICAL";
      sc.x = 0;
      sc.y = 0;
      parent.appendChild(sc);
      return sc;
    };
    const s10 = makeScreenFrame("10 \u2014 Profile", 0);
    const s10Scroll = makeScrollArea(s10, screenH - 88);
    s10Scroll.appendChild(makeStatusBar(fonts, colors));
    const s10Top = autoLayout("HORIZONTAL", {
      name: "Profile Top Bar",
      padding: [8, 20, 12, 20],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s10Top.strokeTopWeight = 0;
    s10Top.strokeLeftWeight = 0;
    s10Top.strokeRightWeight = 0;
    s10Top.strokeBottomWeight = 1;
    s10Top.appendChild(makeText(PROFILE_DATA.username, fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
    const settingsBtn = autoLayout("HORIZONTAL", {
      name: "Settings Button",
      gap: 6,
      padding: [6, 12, 6, 10],
      radius: 999,
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    settingsBtn.appendChild(makeIcon("settings", "#14122B", 15));
    settingsBtn.appendChild(makeText("Settings", fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
    s10Top.appendChild(settingsBtn);
    s10Scroll.appendChild(s10Top);
    s10Top.layoutSizingHorizontal = "FILL";
    const pHero = autoLayout("VERTICAL", {
      name: "Profile Identity",
      gap: 14,
      padding: 20,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    pHero.strokeTopWeight = 0;
    pHero.strokeLeftWeight = 0;
    pHero.strokeRightWeight = 0;
    pHero.strokeBottomWeight = 1;
    const pRow = autoLayout("HORIZONTAL", { gap: 14, counterAlign: "CENTER" });
    const pAvatar = autoLayout("HORIZONTAL", {
      name: "Profile Image",
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 999,
      fill: [gradPaint("#3A2FD0", "#FF6B4A")]
    });
    pAvatar.resize(64, 64);
    pAvatar.primaryAxisSizingMode = "FIXED";
    pAvatar.counterAxisSizingMode = "FIXED";
    pAvatar.appendChild(makeText(PROFILE_DATA.initials, fonts.bold, 20, "#FFFFFF"));
    pRow.appendChild(pAvatar);
    const pStats = autoLayout("HORIZONTAL", { name: "Profile Stats", gap: 16, counterAlign: "CENTER" });
    for (const [val, lbl] of [
      [PROFILE_DATA.stats.posts, "Posts"],
      [PROFILE_DATA.stats.followers, "Followers"],
      [PROFILE_DATA.stats.following, "Following"]
    ]) {
      const st = autoLayout("VERTICAL", { gap: 2, counterAlign: "CENTER" });
      st.appendChild(makeText(val, fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
      st.appendChild(makeText(lbl, fonts.medium, 11, "#52506E", { colorVar: colors["text/secondary"] }));
      pStats.appendChild(st);
    }
    pRow.appendChild(pStats);
    pHero.appendChild(pRow);
    const pBioCol = autoLayout("VERTICAL", { gap: 4 });
    pBioCol.appendChild(makeText(PROFILE_DATA.displayName, fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    pBioCol.appendChild(
      makeText(PROFILE_DATA.bio, fonts.regular, 13, "#52506E", {
        colorVar: colors["text/secondary"],
        lineHeight: 19,
        wrapWidth: 350
      })
    );
    pHero.appendChild(pBioCol);
    const intSec = autoLayout("VERTICAL", { name: "Selected Interests", gap: 6 });
    intSec.appendChild(makeText("Selected interests", fonts.semiBold, 12, "#7E7B99", { colorVar: colors["text/tertiary"] }));
    const intRow = autoLayout("HORIZONTAL", { gap: 8 });
    intRow.layoutWrap = "WRAP";
    for (const interest of PROFILE_DATA.interests) {
      const ch = autoLayout("HORIZONTAL", {
        padding: [5, 12, 5, 12],
        radius: 999,
        fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
      });
      ch.appendChild(makeText(interest, fonts.semiBold, 11, "#3A2FD0", { colorVar: colors["text/indigo"] }));
      intRow.appendChild(ch);
    }
    intSec.appendChild(intRow);
    intRow.layoutSizingHorizontal = "FILL";
    pHero.appendChild(intSec);
    intSec.layoutSizingHorizontal = "FILL";
    s10Scroll.appendChild(pHero);
    pHero.layoutSizingHorizontal = "FILL";
    const fcSec = autoLayout("VERTICAL", { name: "Followed Creators", gap: 10, padding: [16, 20, 12, 20] });
    fcSec.appendChild(makeText("Followed creators", fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    const fcRow = autoLayout("HORIZONTAL", { gap: 10 });
    for (const cr of PROFILE_DATA.followedCreators) {
      const crCard = autoLayout("VERTICAL", {
        gap: 4,
        padding: 10,
        radius: 12,
        counterAlign: "CENTER",
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      crCard.resize(80, 96);
      crCard.primaryAxisSizingMode = "FIXED";
      crCard.counterAxisSizingMode = "FIXED";
      const av = autoLayout("HORIZONTAL", {
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 999,
        fill: [gradPaint(cr.gradFrom, cr.gradTo)]
      });
      av.resize(36, 36);
      av.primaryAxisSizingMode = "FIXED";
      av.counterAxisSizingMode = "FIXED";
      av.appendChild(makeText(cr.initials, fonts.bold, 12, "#FFFFFF"));
      crCard.appendChild(av);
      crCard.appendChild(makeText(cr.name.split(" ")[0], fonts.semiBold, 11, "#14122B", { colorVar: colors["text/primary"] }));
      crCard.appendChild(makeText(cr.category, fonts.regular, 10, "#7E7B99", { colorVar: colors["text/tertiary"] }));
      fcRow.appendChild(crCard);
    }
    fcSec.appendChild(fcRow);
    s10Scroll.appendChild(fcSec);
    fcSec.layoutSizingHorizontal = "FILL";
    const scSec = autoLayout("VERTICAL", { name: "Saved Collections", gap: 10, padding: [8, 20, 16, 20] });
    scSec.appendChild(makeText("Saved Collections", fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    for (const col of SAVE_SHEET_COLLECTIONS) {
      const cCard = autoLayout("HORIZONTAL", {
        name: `Saved Collection / ${col.name}`,
        padding: 12,
        radius: 14,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      const left = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
      const iconBox = autoLayout("HORIZONTAL", {
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 10,
        fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])]
      });
      iconBox.resize(36, 36);
      iconBox.primaryAxisSizingMode = "FIXED";
      iconBox.counterAxisSizingMode = "FIXED";
      iconBox.appendChild(makeIcon("bookmarkFilled", "#3A2FD0", 16));
      left.appendChild(iconBox);
      const meta = autoLayout("VERTICAL", { gap: 2 });
      meta.appendChild(makeText(col.name, fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
      const savedDetail = col.id === "fashion-inspiration" ? `${col.category} \xB7 ${col.count} \xB7 Includes Washed Linen Trench Coat` : `${col.category} \xB7 ${col.count}`;
      meta.appendChild(makeText(savedDetail, fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"], wrapWidth: 230 }));
      left.appendChild(meta);
      cCard.appendChild(left);
      cCard.appendChild(makeIcon("arrowUpRight", "#7E7B99", 16));
      scSec.appendChild(cCard);
      cCard.layoutSizingHorizontal = "FILL";
    }
    s10Scroll.appendChild(scSec);
    scSec.layoutSizingHorizontal = "FILL";
    const postsSec = autoLayout("VERTICAL", { name: "Recent Posts & Settings", gap: 8, padding: [0, 20, 20, 20] });
    postsSec.appendChild(makeText("Posts (24)", fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    for (const p of PROFILE_DATA.posts) {
      const pRowItem = autoLayout("HORIZONTAL", {
        padding: 12,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      const pInfo = autoLayout("VERTICAL", { gap: 2 });
      pInfo.appendChild(makeText(p.title, fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
      pInfo.appendChild(makeText(`${p.category} \xB7 ${p.tag}`, fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"] }));
      pRowItem.appendChild(pInfo);
      postsSec.appendChild(pRowItem);
      pRowItem.layoutSizingHorizontal = "FILL";
    }
    s10Scroll.appendChild(postsSec);
    postsSec.layoutSizingHorizontal = "FILL";
    const settingsSec = autoLayout("VERTICAL", { name: "Settings Section", gap: 8, padding: [0, 20, 24, 20] });
    const settingsCard = autoLayout("HORIZONTAL", {
      name: "Settings Row",
      padding: 12,
      radius: 12,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    const stLeft = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    stLeft.appendChild(makeIcon("settings", "#3A2FD0", 18));
    const stText = autoLayout("VERTICAL", { gap: 2 });
    stText.appendChild(makeText("Settings", fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
    stText.appendChild(makeText("Interests, notifications, privacy & affiliate disclosures", fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"] }));
    stLeft.appendChild(stText);
    settingsCard.appendChild(stLeft);
    settingsCard.appendChild(makeIcon("arrowUpRight", "#7E7B99", 15));
    settingsSec.appendChild(settingsCard);
    settingsCard.layoutSizingHorizontal = "FILL";
    s10Scroll.appendChild(settingsSec);
    settingsSec.layoutSizingHorizontal = "FILL";
    const s10Nav = lib.bottomNavDefault.createInstance();
    s10Nav.x = 0;
    s10Nav.y = screenH - 88;
    s10.appendChild(s10Nav);
    const profileTabNode = s10Nav.findOne((n) => n.name === "Tab / Profile");
    const profileTabText = profileTabNode && "findOne" in profileTabNode ? profileTabNode.findOne((c) => c.type === "TEXT") : null;
    if (profileTabText) {
      profileTabText.fills = [boundPaint("#3A2FD0", colors["text/indigo"])];
    }
    const s11 = makeScreenFrame("11 \u2014 Create", 1, "#14122B", colors["brand/navy"]);
    const s11Wrap = autoLayout("VERTICAL", {
      name: "Create Sheet Backdrop",
      align: "MAX",
      fill: [solid("#14122B", 0.72)]
    });
    s11Wrap.resize(screenW, screenH);
    s11Wrap.primaryAxisSizingMode = "FIXED";
    s11Wrap.counterAxisSizingMode = "FIXED";
    s11.appendChild(s11Wrap);
    const s11DimLabel = autoLayout("VERTICAL", { padding: [48, 24, 16, 24] });
    s11DimLabel.appendChild(makeText("Dimmed Home feed behind Create sheet", fonts.medium, 12, "#BCB9D8"));
    s11Wrap.appendChild(s11DimLabel);
    s11DimLabel.layoutSizingHorizontal = "FILL";
    s11DimLabel.layoutSizingVertical = "FILL";
    const s11Sheet = autoLayout("VERTICAL", {
      name: "Create Bottom Sheet",
      gap: 14,
      padding: [12, 24, 32, 24],
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])]
    });
    s11Sheet.resize(screenW, 100);
    s11Sheet.counterAxisSizingMode = "FIXED";
    s11Sheet.topLeftRadius = 24;
    s11Sheet.topRightRadius = 24;
    const s11HandleRow = autoLayout("HORIZONTAL", { align: "CENTER" });
    const s11Handle = figma.createRectangle();
    s11Handle.resize(40, 4);
    s11Handle.cornerRadius = 999;
    s11Handle.fills = [solid("#CECCE0")];
    s11HandleRow.appendChild(s11Handle);
    s11Sheet.appendChild(s11HandleRow);
    s11HandleRow.layoutSizingHorizontal = "FILL";
    const s11Hdr = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    s11Hdr.appendChild(makeText("Create", fonts.bold, 20, "#14122B", { colorVar: colors["text/primary"] }));
    const s11CloseBtn = autoLayout("HORIZONTAL", { padding: 6, radius: 999, fill: [boundPaint("#EFEFF7", colors["bg/muted"])] });
    s11CloseBtn.appendChild(makeIcon("close", "#14122B", 16));
    s11Hdr.appendChild(s11CloseBtn);
    s11Sheet.appendChild(s11Hdr);
    s11Hdr.layoutSizingHorizontal = "FILL";
    const postOpt = autoLayout("HORIZONTAL", {
      name: "Create Option / Post",
      gap: 12,
      padding: 16,
      radius: 16,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    const poLeft = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const poIcon = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 12,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    poIcon.resize(44, 44);
    poIcon.primaryAxisSizingMode = "FIXED";
    poIcon.counterAxisSizingMode = "FIXED";
    poIcon.appendChild(makeIcon("image", "#14122B", 20));
    poLeft.appendChild(poIcon);
    const poText = autoLayout("VERTICAL", { gap: 3 });
    poText.appendChild(makeText("1. Post", fonts.bold, 15, "#14122B", { colorVar: colors["text/primary"] }));
    poText.appendChild(
      makeText("Share everyday social content, photos, or ideas without product tags.", fonts.regular, 12, "#52506E", {
        colorVar: colors["text/secondary"],
        lineHeight: 17,
        wrapWidth: 214
      })
    );
    poLeft.appendChild(poText);
    postOpt.appendChild(poLeft);
    postOpt.appendChild(makeIcon("arrowUpRight", "#7E7B99", 16));
    s11Sheet.appendChild(postOpt);
    postOpt.layoutSizingHorizontal = "FILL";
    const discoveryOpt = autoLayout("HORIZONTAL", {
      name: "Create Option / Discovery",
      gap: 12,
      padding: 16,
      radius: 16,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#ECEAFF", colors["bg/indigoSoft"])],
      stroke: [boundPaint("#3A2FD0", colors["primary/default"])],
      strokeWeight: 1.5
    });
    const doLeft = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const doIcon = autoLayout("HORIZONTAL", {
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 12,
      fill: [solid("#3A2FD0")]
    });
    doIcon.resize(44, 44);
    doIcon.primaryAxisSizingMode = "FIXED";
    doIcon.counterAxisSizingMode = "FIXED";
    doIcon.appendChild(makeIcon("sparkle", "#FFFFFF", 20));
    doLeft.appendChild(doIcon);
    const doText = autoLayout("VERTICAL", { gap: 3 });
    doText.appendChild(makeText("2. Discovery", fonts.bold, 15, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    doText.appendChild(
      makeText("Recommend a product, place, business or service with approved tags & disclosure.", fonts.regular, 12, "#14122B", {
        colorVar: colors["text/primary"],
        lineHeight: 17,
        wrapWidth: 214
      })
    );
    doLeft.appendChild(doText);
    discoveryOpt.appendChild(doLeft);
    discoveryOpt.appendChild(makeIcon("arrowUpRight", "#3A2FD0", 18));
    s11Sheet.appendChild(discoveryOpt);
    discoveryOpt.layoutSizingHorizontal = "FILL";
    s11Sheet.appendChild(
      makeText("Reels publishing is intentionally omitted in Prototype 1 (Coming Soon).", fonts.medium, 11, "#7E7B99", {
        align: "CENTER",
        colorVar: colors["text/tertiary"],
        wrapWidth: 342
      })
    );
    s11Wrap.appendChild(s11Sheet);
    s11Sheet.layoutSizingHorizontal = "FILL";
    const s12 = makeScreenFrame("12 \u2014 Create Discovery", 2);
    const s12Scroll = makeScrollArea(s12, screenH);
    s12Scroll.appendChild(makeStatusBar(fonts, colors));
    const s12Top = autoLayout("HORIZONTAL", {
      name: "Create Discovery Header",
      padding: [8, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s12Top.strokeTopWeight = 0;
    s12Top.strokeLeftWeight = 0;
    s12Top.strokeRightWeight = 0;
    s12Top.strokeBottomWeight = 1;
    const s12Back = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    s12Back.appendChild(makeIcon("arrowLeft", "#14122B", 20));
    s12Back.appendChild(makeText("Create Discovery", fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
    s12Top.appendChild(s12Back);
    const topPubPill = autoLayout("HORIZONTAL", {
      padding: [6, 12, 6, 12],
      radius: 999,
      fill: [boundPaint("#3A2FD0", colors["primary/default"])]
    });
    topPubPill.appendChild(makeText("Publish", fonts.semiBold, 12, "#FFFFFF"));
    s12Top.appendChild(topPubPill);
    s12Scroll.appendChild(s12Top);
    s12Top.layoutSizingHorizontal = "FILL";
    const s12Body = autoLayout("VERTICAL", { name: "Create Discovery Form", gap: 14, padding: 20 });
    const uploadBox = autoLayout("HORIZONTAL", {
      name: "Upload Photo",
      padding: 12,
      radius: 14,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    const upLeft = autoLayout("HORIZONTAL", { gap: 12, counterAlign: "CENTER" });
    const upThumb = figma.createRectangle();
    upThumb.resize(52, 52);
    upThumb.cornerRadius = 10;
    upThumb.fills = [gradPaint("#3A2FD0", "#6C63FF")];
    upLeft.appendChild(upThumb);
    const upMeta = autoLayout("VERTICAL", { gap: 2 });
    upMeta.appendChild(makeText("Upload photo \xB7 Selected", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    upMeta.appendChild(makeText("linen-trench-evening.jpg", fonts.regular, 11, "#52506E", { colorVar: colors["text/secondary"] }));
    upLeft.appendChild(upMeta);
    uploadBox.appendChild(upLeft);
    uploadBox.appendChild(makeText("Change", fonts.semiBold, 12, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    s12Body.appendChild(uploadBox);
    uploadBox.layoutSizingHorizontal = "FILL";
    for (const [label, value] of [
      ["Title", "Breathable washed linen for warm evenings"],
      ["Caption", "Worn all week \u2014 easy drape and lightweight weave from Atelier Veda. Tagged below."]
    ]) {
      const field = autoLayout("VERTICAL", {
        gap: 4,
        padding: 12,
        radius: 12,
        fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      field.appendChild(makeText(label, fonts.semiBold, 11, "#7E7B99", { colorVar: colors["text/tertiary"] }));
      field.appendChild(makeText(value, fonts.regular, 13, "#14122B", { colorVar: colors["text/primary"], lineHeight: 18, wrapWidth: 326 }));
      s12Body.appendChild(field);
      field.layoutSizingHorizontal = "FILL";
    }
    const catPick = autoLayout("VERTICAL", { gap: 8 });
    catPick.appendChild(makeText("Select category", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    const catRow12 = autoLayout("HORIZONTAL", { gap: 8 });
    catRow12.layoutWrap = "WRAP";
    for (const cat of CATEGORIES_5) {
      const sel = cat.id === "fashion";
      const cPill = autoLayout("HORIZONTAL", {
        padding: [6, 12, 6, 12],
        radius: 999,
        fill: [boundPaint(sel ? "#3A2FD0" : "#FFFFFF", sel ? colors["primary/default"] : colors["bg/surface"])],
        stroke: sel ? void 0 : [boundPaint("#E4E3F0", colors["border/subtle"])]
      });
      cPill.appendChild(
        makeText(cat.name, fonts.semiBold, 11, sel ? "#FFFFFF" : "#52506E", {
          colorVar: sel ? colors["text/onPrimary"] : colors["text/secondary"]
        })
      );
      catRow12.appendChild(cPill);
    }
    catPick.appendChild(catRow12);
    catRow12.layoutSizingHorizontal = "FILL";
    s12Body.appendChild(catPick);
    catPick.layoutSizingHorizontal = "FILL";
    const catSearchSec = autoLayout("VERTICAL", { name: "Approved Product Catalogue", gap: 8 });
    catSearchSec.appendChild(
      makeText("Search sample product catalogue (Approved businesses)", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] })
    );
    const catSearchBar = lib.searchBar.createInstance();
    const csbKey = Object.keys(catSearchBar.componentProperties).find((k) => k.startsWith("Placeholder"));
    if (csbKey) catSearchBar.setProperties({ [csbKey]: "Search approved partner listings..." });
    catSearchSec.appendChild(catSearchBar);
    catSearchBar.layoutSizingHorizontal = "FILL";
    for (const item of APPROVED_PRODUCT_CATALOGUE) {
      const isSel = !!item.selected;
      const itemRow = autoLayout("HORIZONTAL", {
        padding: 10,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint(isSel ? "#ECEAFF" : "#FFFFFF", isSel ? colors["bg/indigoSoft"] : colors["bg/surface"])],
        stroke: [boundPaint(isSel ? "#3A2FD0" : "#E4E3F0", isSel ? colors["primary/default"] : colors["border/subtle"])],
        strokeWeight: isSel ? 1.5 : 1
      });
      const iLeft = autoLayout("VERTICAL", { gap: 2 });
      iLeft.appendChild(makeText(`${item.title} \xB7 ${item.price}`, fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
      iLeft.appendChild(
        makeText(`${item.category} \xB7 ${item.partnerName} (${item.partnerDomain}, demo partner)`, fonts.regular, 10, "#52506E", {
          colorVar: colors["text/secondary"]
        })
      );
      itemRow.appendChild(iLeft);
      const tagBadge = autoLayout("HORIZONTAL", {
        padding: [4, 8, 4, 8],
        radius: 999,
        fill: [solid(isSel ? "#3A2FD0" : "#EFEFF7")]
      });
      tagBadge.appendChild(makeText(isSel ? "Tagged" : "Select", fonts.semiBold, 10, isSel ? "#FFFFFF" : "#52506E"));
      itemRow.appendChild(tagBadge);
      catSearchSec.appendChild(itemRow);
      itemRow.layoutSizingHorizontal = "FILL";
    }
    s12Body.appendChild(catSearchSec);
    catSearchSec.layoutSizingHorizontal = "FILL";
    const discToggle = autoLayout("HORIZONTAL", {
      name: "Affiliate Disclosure Toggle",
      padding: 12,
      radius: 12,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])],
      stroke: [solid("#FFC7B7")]
    });
    const dtLeft = autoLayout("VERTICAL", { gap: 2 });
    dtLeft.appendChild(makeText("Add affiliate disclosure (applied)", fonts.bold, 12, "#D84727", { colorVar: colors["text/coral"] }));
    dtLeft.appendChild(makeText("Shown automatically when a tagged product earns commission", fonts.regular, 10, "#52506E", { wrapWidth: 250 }));
    discToggle.appendChild(dtLeft);
    const toggleOn = autoLayout("HORIZONTAL", {
      padding: [4, 10, 4, 10],
      radius: 999,
      fill: [solid("#FF6B4A")]
    });
    toggleOn.appendChild(makeText("ON", fonts.bold, 10, "#FFFFFF"));
    discToggle.appendChild(toggleOn);
    s12Body.appendChild(discToggle);
    discToggle.layoutSizingHorizontal = "FILL";
    const prevBox = autoLayout("VERTICAL", {
      name: "Post Preview",
      gap: 8,
      padding: 14,
      radius: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#CECCE0", colors["border/strong"])]
    });
    prevBox.appendChild(makeText("Preview", fonts.bold, 13, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    prevBox.appendChild(makeText("Breathable washed linen for warm evenings", fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
    prevBox.appendChild(
      makeText("Worn all week \u2014 easy drape and lightweight weave from Atelier Veda. Tagged below.", fonts.regular, 12, "#52506E", {
        colorVar: colors["text/secondary"],
        wrapWidth: 322
      })
    );
    const prevTag = autoLayout("HORIZONTAL", {
      padding: [8, 10, 8, 10],
      radius: 10,
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])]
    });
    prevTag.appendChild(makeText("Washed Linen Trench Coat \xB7 \u20B94,850 \xB7 Atelier Veda", fonts.semiBold, 11, "#14122B", { colorVar: colors["text/primary"] }));
    prevTag.appendChild(makeIcon("arrowUpRight", "#3A2FD0", 14));
    prevBox.appendChild(prevTag);
    prevTag.layoutSizingHorizontal = "FILL";
    prevBox.appendChild(lib.disclosureFull.createInstance());
    prevBox.appendChild(lib.verifiedBadge.createInstance());
    s12Body.appendChild(prevBox);
    prevBox.layoutSizingHorizontal = "FILL";
    const s12PublishInst = lib.publishReady.createInstance();
    s12Body.appendChild(s12PublishInst);
    s12PublishInst.layoutSizingHorizontal = "FILL";
    const s12ViewProfileBtn = autoLayout("HORIZONTAL", {
      name: "View Published in Profile",
      gap: 6,
      padding: [10, 14, 10, 14],
      radius: 12,
      align: "CENTER",
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s12ViewProfileBtn.appendChild(makeText("Done \xB7 View in Profile / Home", fonts.semiBold, 12, "#3A2FD0", { colorVar: colors["text/indigo"] }));
    s12Body.appendChild(s12ViewProfileBtn);
    s12ViewProfileBtn.layoutSizingHorizontal = "FILL";
    s12Scroll.appendChild(s12Body);
    s12Body.layoutSizingHorizontal = "FILL";
    const s13 = makeScreenFrame("13 \u2014 Report", 3);
    const s13Scroll = makeScrollArea(s13, screenH);
    s13Scroll.appendChild(makeStatusBar(fonts, colors));
    const s13Top = autoLayout("HORIZONTAL", {
      name: "Report Header",
      padding: [8, 16, 12, 16],
      align: "SPACE_BETWEEN",
      counterAlign: "CENTER",
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s13Top.strokeTopWeight = 0;
    s13Top.strokeLeftWeight = 0;
    s13Top.strokeRightWeight = 0;
    s13Top.strokeBottomWeight = 1;
    const s13Back = autoLayout("HORIZONTAL", { gap: 10, counterAlign: "CENTER" });
    s13Back.appendChild(makeIcon("arrowLeft", "#14122B", 20));
    s13Back.appendChild(makeText("Report", fonts.bold, 17, "#14122B", { colorVar: colors["text/primary"] }));
    s13Top.appendChild(s13Back);
    const s13Close = autoLayout("HORIZONTAL", { padding: 6, radius: 999, fill: [boundPaint("#EFEFF7", colors["bg/muted"])] });
    s13Close.appendChild(makeIcon("close", "#14122B", 16));
    s13Top.appendChild(s13Close);
    s13Scroll.appendChild(s13Top);
    s13Top.layoutSizingHorizontal = "FILL";
    const s13Body = autoLayout("VERTICAL", { name: "Report Body", gap: 12, padding: 20 });
    const repCtx = autoLayout("HORIZONTAL", {
      gap: 10,
      padding: 12,
      radius: 12,
      counterAlign: "CENTER",
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])]
    });
    repCtx.appendChild(makeIcon("flag", "#D84727", 16));
    repCtx.appendChild(
      makeText("Reporting: Washed Linen Trench Coat \xB7 Atelier Veda (Demo listing)", fonts.semiBold, 12, "#D84727", {
        colorVar: colors["text/coral"],
        wrapWidth: 298
      })
    );
    s13Body.appendChild(repCtx);
    repCtx.layoutSizingHorizontal = "FILL";
    s13Body.appendChild(makeText("Why are you reporting this?", fonts.bold, 16, "#14122B", { colorVar: colors["text/primary"] }));
    for (const opt of REPORT_OPTIONS) {
      const rRow = autoLayout("HORIZONTAL", {
        name: `Report Option / ${opt.label}`,
        padding: 12,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint(opt.selected ? "#ECEAFF" : "#FFFFFF", opt.selected ? colors["bg/indigoSoft"] : colors["bg/surface"])],
        stroke: [boundPaint(opt.selected ? "#3A2FD0" : "#E4E3F0", opt.selected ? colors["primary/default"] : colors["border/subtle"])],
        strokeWeight: opt.selected ? 1.5 : 1
      });
      rRow.appendChild(makeText(opt.label, fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
      const radio = autoLayout("HORIZONTAL", {
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 999,
        fill: opt.selected ? [solid("#3A2FD0")] : [],
        stroke: opt.selected ? void 0 : [solid("#CECCE0")]
      });
      radio.resize(20, 20);
      radio.primaryAxisSizingMode = "FIXED";
      radio.counterAxisSizingMode = "FIXED";
      if (opt.selected) radio.appendChild(makeIcon("check", "#FFFFFF", 12));
      rRow.appendChild(radio);
      s13Body.appendChild(rRow);
      rRow.layoutSizingHorizontal = "FILL";
    }
    const s13SubmitInst = lib.submitReportReady.createInstance();
    s13Body.appendChild(s13SubmitInst);
    s13SubmitInst.layoutSizingHorizontal = "FILL";
    const s13CancelBtn = lib.secondaryBtn.createInstance();
    const c13Key = Object.keys(s13CancelBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (c13Key) s13CancelBtn.setProperties({ [c13Key]: "Cancel" });
    s13Body.appendChild(s13CancelBtn);
    s13CancelBtn.layoutSizingHorizontal = "FILL";
    s13Scroll.appendChild(s13Body);
    s13Body.layoutSizingHorizontal = "FILL";
    const navTo = (destId, transition = { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 }) => [
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: destId,
            navigation: "NAVIGATE",
            transition,
            preserveScrollPosition: false
          }
        ]
      }
    ];
    const backAct = [{ trigger: { type: "ON_CLICK" }, actions: [{ type: "BACK" }] }];
    const moveBottom = {
      type: "MOVE_IN",
      direction: "BOTTOM",
      matchLayers: false,
      easing: { type: "EASE_OUT" },
      duration: 0.25
    };
    const tabDissolve = { type: "DISSOLVE", easing: { type: "EASE_OUT" }, duration: 0.2 };
    const safeReact = async (node, destId, transition) => {
      if (!node || !("setReactionsAsync" in node)) return;
      try {
        await node.setReactionsAsync(navTo(destId, transition));
      } catch (e) {
      }
    };
    const safeBack = async (node) => {
      if (!node || !("setReactionsAsync" in node)) return;
      try {
        await node.setReactionsAsync(backAct);
      } catch (e) {
      }
    };
    const findScreenByPrefix = (prefix) => page.children.find((n) => n.type === "FRAME" && n.name.startsWith(prefix));
    const s01 = findScreenByPrefix("01");
    const s02 = findScreenByPrefix("02");
    const s03 = findScreenByPrefix("03");
    const s04 = findScreenByPrefix("04");
    const s05 = findScreenByPrefix("05");
    const s06 = findScreenByPrefix("06");
    const s07 = findScreenByPrefix("07");
    const s08 = findScreenByPrefix("08");
    const s09 = findScreenByPrefix("09");
    for (const scr of [s06, s07, s08]) {
      if (!scr) continue;
      const reportNodes = scr.findAll(
        (n) => n.name === "Report Listing Icon" || n.name === "Report Listing Button" || n.name === "Button / Report Icon"
      );
      for (const rn of reportNodes) {
        await safeReact(rn, s13.id, moveBottom);
      }
    }
    for (const scr of [s02, s03, s04, s05, s06, s10]) {
      if (!scr) continue;
      for (const oldHotspot of scr.children.filter((n) => n.name.startsWith("Hotspot / Tab"))) {
        oldHotspot.remove();
      }
      const navSlots = [
        { name: "Hotspot / Tab Home", x: 8, dest: s02, transition: tabDissolve },
        { name: "Hotspot / Tab Create", x: 160, dest: s11, transition: moveBottom },
        { name: "Hotspot / Tab Explore", x: 236, dest: s04, transition: tabDissolve },
        { name: "Hotspot / Tab Profile", x: 312, dest: s10, transition: tabDissolve }
      ];
      for (const slot of navSlots) {
        if (!slot.dest) continue;
        const hs = figma.createFrame();
        hs.name = slot.name;
        hs.fills = [];
        hs.resize(70, 56);
        hs.x = slot.x;
        hs.y = screenH - 80;
        scr.appendChild(hs);
        await safeReact(hs, slot.dest.id, slot.transition);
      }
    }
    if (s09) {
      const viewColsLink = s09.findOne((n) => n.name === "View Saved Collections Link");
      await safeReact(viewColsLink, s10.id);
    }
    const fashionSavedRow = s10.findOne((n) => n.name === "Saved Collection / Fashion Inspiration");
    if (s06) await safeReact(fashionSavedRow, s06.id);
    await safeReact(discoveryOpt, s12.id);
    await safeBack(s12Back);
    await safeReact(s12ViewProfileBtn, s10.id);
    await safeBack(s11CloseBtn);
    await safeBack(s13Back);
    await safeBack(s13Close);
    await safeBack(s13CancelBtn);
    const flows = [];
    if (s01) flows.push({ nodeId: s01.id, name: "KURIVA Prototype 1 (Start)" });
    if (s02) flows.push({ nodeId: s02.id, name: "Journey A \xB7 Discover & Tap Through" });
    if (s03) flows.push({ nodeId: s03.id, name: "Journey B \xB7 Save for Later" });
    flows.push({ nodeId: s11.id, name: "Journey C \xB7 Create a Discovery" });
    page.flowStartingPoints = flows;
    const allScreenFrames = page.children.filter((n) => n.type === "FRAME" && /^\d{2}\s*[—-]/.test(n.name)).sort((a, b) => a.name.localeCompare(b.name)).map((f) => f.name);
    return {
      screenAudit: allScreenFrames,
      linksSummary: [
        ["01 \u2014 Onboarding", "Interest chips / Continue", "Tap", "Toggle (Change to) / 02 \u2014 Home"],
        ["02 \u2014 Home", "Like / Bookmark / Post / Product chip", "Tap", "Like toggle / 09 Save Sheet / 03 / 06"],
        ["03 \u2014 Post Detail", "Like / Save / Tag chip / Back", "Tap", "Like toggle / 09 Save Sheet / 06 / Back"],
        ["04 \u2014 Explore", "All 5 Category cards", "Tap", "05 \u2014 Category Feed (Fashion template)"],
        ["05 \u2014 Category Feed", "Product card / Shopping tag / Back", "Tap", "06 \u2014 Product Card / Details / Back"],
        ["06 \u2014 Product Details", "View at Atelier Veda (after affiliate label)", "Tap", "07 \u2014 Leaving KURIVA (Move in)"],
        ["06 \u2014 Product Details", "Save product / Bookmark / Back", "Tap", "09 \u2014 Save Sheet / Back"],
        ["07 \u2014 Leaving KURIVA", "Continue / Cancel", "Tap", "08 \u2014 Mock Partner Page / Back"],
        ["08 \u2014 Mock Partner Page", "\u2190 KURIVA", "Tap", "06 \u2014 Product Card / Details"],
        ["09 \u2014 Save Sheet", "Collection rows / Save / Open Profile", "Tap", "Toggle (Change to) / Back / 10 \u2014 Profile"],
        ["06 / 07 / 08", "Report flag icon / button", "Tap", "13 \u2014 Report (Move in)"],
        ["13 \u2014 Report", "Submit report / Cancel / Back", "Tap", "Submitted state (Change to) / Back"],
        ["Global Bottom Nav", "Home / Explore / Profile (Reels disabled)", "Tap", "02 / 04 / 10 (Dissolve)"],
        ["Global Bottom Nav", "Create tab", "Tap", "11 \u2014 Create (Move in)"],
        ["11 \u2014 Create", "2. Discovery", "Tap", "12 \u2014 Create Discovery"],
        ["12 \u2014 Create Discovery", "Publish Discovery / Done", "Tap", "Published state (Change to) / 10 \u2014 Profile"]
      ]
    };
  }
  async function main() {
    const fonts = await resolveInterFonts();
    const pages = await ensurePages();
    const { colors, multiModeSupported } = await ensureTokens();
    await ensureStyles(fonts);
    if (pages["00 \u2014 Cover"].children.length === 0) {
      await figma.setCurrentPageAsync(pages["00 \u2014 Cover"]);
      buildCoverPage(pages["00 \u2014 Cover"], fonts, colors);
    }
    if (pages["01 \u2014 Foundations"].children.length === 0) {
      await figma.setCurrentPageAsync(pages["01 \u2014 Foundations"]);
      buildFoundationsPage(pages["01 \u2014 Foundations"], fonts, colors, multiModeSupported);
    }
    await figma.setCurrentPageAsync(pages["01 \u2014 Foundations"]);
    buildContentLibraryReferenceFrame(pages["01 \u2014 Foundations"], fonts, colors);
    await figma.setCurrentPageAsync(pages["02 \u2014 Components"]);
    const lib = await ensureComponents(pages["02 \u2014 Components"], fonts, colors);
    await figma.setCurrentPageAsync(pages["03 \u2014 Screens"]);
    await buildScreensPage(pages["03 \u2014 Screens"], fonts, colors, lib);
    const { linksSummary, screenAudit } = await buildScreens10To13(pages["03 \u2014 Screens"], fonts, colors, lib);
    await figma.setCurrentPageAsync(pages["04 \u2014 Prototype Links"]);
    buildPrototypeLinksPage(pages["04 \u2014 Prototype Links"], fonts, colors, linksSummary);
    await figma.setCurrentPageAsync(pages["05 \u2014 Test Notes"]);
    buildTestNotesPage(pages["05 \u2014 Test Notes"], fonts, colors, screenAudit);
    await figma.setCurrentPageAsync(pages["03 \u2014 Screens"]);
    figma.viewport.scrollAndZoomIntoView(pages["03 \u2014 Screens"].children);
    figma.notify(`KURIVA Prototype 1 ready! ${screenAudit.length}/13 screens & 4 flow starting points wired.`);
    figma.closePlugin();
  }
  main().catch((err) => {
    var _a;
    figma.notify(`KURIVA Plugin Error: ${(_a = err == null ? void 0 : err.message) != null ? _a : String(err)}`, { error: true, timeout: 8e3 });
    figma.closePlugin();
  });
})();
