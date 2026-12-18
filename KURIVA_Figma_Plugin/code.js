"use strict";
(() => {
  // src/data.ts
  var BRAND = {
    name: "KURIVA",
    tagline: "Discover \xB7 Explore \xB7 Connect",
    projectName: "KURIVA \u2014 Prototype 1 \u2014 Discovery & Affiliate Links",
    intro: "Discover trusted creator picks, inspiring ideas and verified businesses across every category you care about."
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
    bag: '<path d="M5.5 8h13l1 12h-15zM8.5 8a3.5 3.5 0 0 1 7 0"/>'
  };
  function iconSvg(name, hex, size = 20) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${hex}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" color="${hex}">${ICONS[name]}</svg>`;
  }
  var COLOR_PALETTE = {
    // Official Brand
    "brand/indigo": { light: "#3A2FD0", dark: "#3A2FD0", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/coral": { light: "#FF6B4A", dark: "#FF6B4A", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/navy": { light: "#14122B", dark: "#14122B", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    "brand/coolWhite": { light: "#F8F8FC", dark: "#F8F8FC", scopes: ["FRAME_FILL", "SHAPE_FILL", "TEXT_FILL"] },
    // Surfaces
    "bg/canvas": { light: "#F8F8FC", dark: "#0D0B1D", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/surface": { light: "#FFFFFF", dark: "#14122B", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/muted": { light: "#EFEFF7", dark: "#1E1B3D", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/indigoSoft": { light: "#ECEAFF", dark: "#241E66", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/coralSoft": { light: "#FFF0EC", dark: "#3D201B", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    "bg/successSoft": { light: "#E7F6EF", dark: "#113428", scopes: ["FRAME_FILL", "SHAPE_FILL"] },
    // Text
    "text/primary": { light: "#14122B", dark: "#F8F8FC", scopes: ["TEXT_FILL"] },
    "text/secondary": { light: "#52506E", dark: "#BCB9D8", scopes: ["TEXT_FILL"] },
    "text/tertiary": { light: "#7E7B99", dark: "#8A87AA", scopes: ["TEXT_FILL"] },
    "text/onPrimary": { light: "#FFFFFF", dark: "#FFFFFF", scopes: ["TEXT_FILL"] },
    "text/indigo": { light: "#3A2FD0", dark: "#A69FFF", scopes: ["TEXT_FILL"] },
    "text/coral": { light: "#D84727", dark: "#FF9880", scopes: ["TEXT_FILL"] },
    "text/success": { light: "#137A55", dark: "#5EE0AF", scopes: ["TEXT_FILL"] },
    // Borders & Actions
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
    {
      id: "fashion",
      name: "Fashion",
      count: "142 finds",
      selectedDefault: true,
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF",
      accent: "#FF6B4A"
    },
    {
      id: "travel",
      name: "Travel",
      count: "138 finds",
      selectedDefault: true,
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      accent: "#FF6B4A"
    },
    {
      id: "food",
      name: "Food",
      count: "145 finds",
      selectedDefault: false,
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87",
      accent: "#14122B"
    },
    {
      id: "lifestyle",
      name: "Lifestyle",
      count: "140 finds",
      selectedDefault: true,
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF",
      accent: "#FF6B4A"
    },
    {
      id: "technology",
      name: "Technology",
      count: "139 finds",
      selectedDefault: false,
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0",
      accent: "#F8F8FC"
    }
  ];
  var HOME_FEED_POSTS = [
    {
      id: "post-lifestyle-ordinary",
      authorName: "Maya Kapoor",
      authorHandle: "@mayamakes.space",
      authorInitials: "MK",
      authorType: "Creator",
      verified: false,
      category: "Lifestyle",
      time: "1h",
      caption: "Sunday afternoon reset \u2014 opened the linen curtains, cleared my reading corner and kept only five books on the shelf. Calm spaces cost nothing.",
      likes: "1,240",
      comments: "48",
      photoLabel: "Editorial Lifestyle Photo \xB7 Sunlit Reading Corner",
      gradFrom: "#4B3FE0",
      gradTo: "#A19BFF",
      isShopping: false
    },
    {
      id: "post-fashion-shopping",
      authorName: "Elena Vance",
      authorHandle: "@elenastyles",
      authorInitials: "EV",
      authorType: "Creator",
      verified: false,
      category: "Fashion",
      time: "3h",
      caption: "Relaxed tailoring for humid evenings \u2014 breathable washed linen that drapes cleanly over wide-leg trousers. Linked the exact trench below.",
      likes: "1,840",
      comments: "64",
      photoLabel: "Editorial Fashion Photo \xB7 Relaxed Linen Trench",
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF",
      isShopping: true,
      productTitle: "Washed Linen Trench Coat",
      productPrice: "\u20B94,850",
      partnerName: "Atelier Veda",
      disclosureText: "Affiliate link \xB7 May earn commission"
    },
    {
      id: "post-travel-ordinary",
      authorName: "Kabir Sen",
      authorHandle: "@kabirwanders",
      authorInitials: "KS",
      authorType: "Creator",
      verified: false,
      category: "Travel",
      time: "5h",
      caption: "6:15 AM mist rolling over the tea terraces in Munnar before the trails wake up. Save this viewpoint if you are heading south next month.",
      likes: "2,190",
      comments: "91",
      photoLabel: "Editorial Travel Photo \xB7 Misty Ridge Trail",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      isShopping: false
    },
    {
      id: "post-food-business",
      authorName: "Roast & Hearth",
      authorHandle: "@roastandhearth",
      authorInitials: "RH",
      authorType: "Business",
      verified: true,
      category: "Food",
      time: "8h",
      caption: "Fresh single-origin pour-over notes from Chikmagalur \u2014 toasted almond, dark plum and a bright finish. Weekend tasting flights open till 6 PM.",
      likes: "912",
      comments: "37",
      photoLabel: "Editorial Food Photo \xB7 Morning Pour-Over & Pastry",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87",
      isShopping: false
    },
    {
      id: "post-tech-shopping",
      authorName: "Arjun Mehta",
      authorHandle: "@arjun.tech",
      authorInitials: "AM",
      authorType: "Creator",
      verified: false,
      category: "Technology",
      time: "1d",
      caption: "Three weeks of flights and busy caf\xE9s later \u2014 these compact ANC headphones still fold flat into my coat pocket with zero creak.",
      likes: "1,405",
      comments: "53",
      photoLabel: "Editorial Tech Photo \xB7 Minimal Matte Headphones",
      gradFrom: "#1C1842",
      gradTo: "#4B3FE0",
      isShopping: true,
      productTitle: "Northline Fold ANC Headphones",
      productPrice: "\u20B97,999",
      partnerName: "Northline Audio",
      disclosureText: "Affiliate link \xB7 May earn commission"
    }
  ];
  var FASHION_PRODUCTS = [
    {
      title: "Washed Linen Trench Coat",
      partner: "Atelier Veda",
      price: "\u20B94,850",
      gradFrom: "#3A2FD0",
      gradTo: "#6C63FF",
      saved: true
    },
    {
      title: "Structured Canvas Tote",
      partner: "Kora Goods",
      price: "\u20B92,190",
      gradFrom: "#FF6B4A",
      gradTo: "#FF9E87",
      saved: false
    }
  ];
  var FEATURED_PRODUCT_DETAIL = {
    id: "linen-trench",
    title: "Washed Linen Trench Coat",
    category: "Fashion",
    price: "\u20B94,850",
    partnerName: "Atelier Veda",
    partnerMonogram: "AV",
    partnerDomain: "atelierveda.example",
    destinationUrl: "https://atelierveda.example/washed-linen-trench",
    demoVerificationLabel: "Demo verified partner (Prototype only)",
    description: "Relaxed-fit washed linen coat tailored in small batches for breathable everyday layering. Sold and fulfilled externally by Atelier Veda.",
    highlights: ["100% Washed Linen", "Breathable Weave", "External Partner Listing"],
    affiliateDisclosure: "Affiliate Link \xB7 KURIVA may earn a commission from qualifying purchases. You will buy directly on Atelier Veda\u2019s website.",
    gradFrom: "#3A2FD0",
    gradTo: "#6C63FF"
  };
  var SAVE_SHEET_COLLECTIONS = [
    { id: "fashion-inspiration", name: "Fashion Inspiration", count: "14 items", category: "Fashion", selected: true },
    { id: "travel-wishlist", name: "Travel Wishlist", count: "9 items", category: "Travel", selected: false },
    { id: "tech-discoveries", name: "Tech Discoveries", count: "6 items", category: "Technology", selected: false }
  ];

  // src/code.ts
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
    const f = figma.createFrame();
    f.layoutMode = direction;
    f.primaryAxisSizingMode = "AUTO";
    f.counterAxisSizingMode = "AUTO";
    f.fills = opts.fill ?? [];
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
      f.strokeWeight = opts.strokeWeight ?? 1;
    }
    if (opts.radius !== void 0) f.cornerRadius = opts.radius;
    if (opts.clips !== void 0) f.clipsContent = opts.clips;
    return f;
  }
  function makeText(content, font, size, colorHex, opts = {}) {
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
      t.resize(opts.wrapWidth, Math.max(16, opts.lineHeight ?? size * 1.35));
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
      for (const c of candidates) {
        if (inter.includes(c)) return { family: "Inter", style: c };
      }
      return { family: "Inter", style: inter[0] ?? fallback };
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
    if (!existing.find((p) => p.name === required[0]) && existing[0]?.name === "Page 1") {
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
    const existingCols = await figma.variables.getLocalVariableCollectionsAsync();
    const existingVars = await figma.variables.getLocalVariablesAsync();
    const findOrCreateCol = (name) => {
      const found = existingCols.find((c) => c.name === name);
      return found ?? figma.variables.createVariableCollection(name);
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
    let darkModeId = colorCol.modes.find((m) => m.name === "Dark")?.modeId ?? null;
    let multiModeSupported = !!darkModeId;
    if (!darkModeId) {
      try {
        darkModeId = colorCol.addMode("Dark");
        multiModeSupported = true;
      } catch {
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
    const tokenByVarId = {};
    for (const [name, v] of Object.entries(colors)) tokenByVarId[v.id] = name;
    const darkContext = {
      multiModeSupported,
      colorCollection: colorCol,
      darkModeId: darkModeId ?? null,
      darkColors,
      tokenByVarId
    };
    return { colors, darkColors, spacing, multiModeSupported, darkContext };
  }
  var DARK_ICON_MAP = {
    "#14122B": "#F8F8FC",
    "#000000": "#F8F8FC",
    "#52506E": "#BCB9D8",
    "#7E7B99": "#8A87AA",
    "#3A2FD0": "#A69FFF",
    "#D84727": "#FF9880",
    "#137A55": "#5EE0AF",
    "#FF6B4A": "#FF8E73"
  };
  var DARK_SHAPE_MAP = {
    "#3A2FD0": "#5A50EE",
    "#CECCE0": "#3E396E",
    "#E4E3F0": "#2B274F"
  };
  var DARK_TEXT_MAP = {
    "#14122B": "#F8F8FC",
    "#52506E": "#BCB9D8",
    "#7E7B99": "#8A87AA",
    "#3A2FD0": "#A69FFF"
  };
  function rgbToHex(c) {
    const h = (v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0").toUpperCase();
    return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
  }
  function remapUnboundSolid(paint, map) {
    const to = map[rgbToHex(paint.color)];
    if (!to) return null;
    return { ...paint, color: hexToRgb(to) };
  }
  function applyDarkToClone(clone, ctx) {
    if (ctx.multiModeSupported && ctx.darkModeId) {
      try {
        clone.setExplicitVariableModeForCollection(ctx.colorCollection, ctx.darkModeId);
      } catch {
      }
    }
    const nodes = [clone, ...clone.findAll()];
    for (const node of nodes) {
      const isVectorLike = node.type === "VECTOR" || node.type === "ELLIPSE" || node.type === "LINE" || node.type === "STAR" || node.type === "POLYGON" || node.type === "BOOLEAN_OPERATION";
      const map = isVectorLike ? DARK_ICON_MAP : node.type === "TEXT" ? DARK_TEXT_MAP : DARK_SHAPE_MAP;
      for (const key of ["fills", "strokes"]) {
        let paints = null;
        try {
          const raw = node[key];
          if (Array.isArray(raw)) paints = raw;
        } catch {
          paints = null;
        }
        if (!paints || paints.length === 0) continue;
        let changed = false;
        const next = [];
        for (const p of paints) {
          if (p.type !== "SOLID") {
            next.push(p);
            continue;
          }
          const alias = p.boundVariables?.color;
          if (alias) {
            if (!ctx.multiModeSupported) {
              const token = ctx.tokenByVarId[alias.id];
              const palette = COLOR_PALETTE;
              const spec = token ? palette[token] : void 0;
              const darkVar = token ? ctx.darkColors[token] : void 0;
              if (spec && darkVar) {
                next.push({
                  ...p,
                  color: hexToRgb(spec.dark),
                  boundVariables: { ...p.boundVariables, color: { type: "VARIABLE_ALIAS", id: darkVar.id } }
                });
                changed = true;
                continue;
              }
            }
            next.push(p);
            continue;
          }
          const swapped = remapUnboundSolid(p, map);
          if (swapped) {
            next.push(swapped);
            changed = true;
          } else {
            next.push(p);
          }
        }
        if (changed) {
          try {
            node[key] = next;
          } catch {
          }
        }
      }
    }
  }
  async function mirrorReactions(source, clone, destByLightId) {
    const srcNodes = [source, ...source.findAll()];
    const cloneNodes = [clone, ...clone.findAll()];
    const count = Math.min(srcNodes.length, cloneNodes.length);
    for (let i = 0; i < count; i++) {
      const src = srcNodes[i];
      const dst = cloneNodes[i];
      let reactions = null;
      try {
        const raw = src.reactions;
        if (Array.isArray(raw) && raw.length > 0) reactions = raw;
      } catch {
        reactions = null;
      }
      if (!reactions) continue;
      const next = reactions.map((r) => ({
        ...r,
        actions: (r.actions ?? []).map((a) => {
          if (a.type === "NODE" && a.destinationId && destByLightId[a.destinationId]) {
            return { ...a, destinationId: destByLightId[a.destinationId] };
          }
          return a;
        })
      }));
      try {
        const target = dst;
        if (target.setReactionsAsync) await target.setReactionsAsync(next);
      } catch {
      }
    }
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
    badge.appendChild(makeText("Prototype 1 \xB7 v1.1", fonts.semiBold, 13, "#FFFFFF"));
    topRow.appendChild(badge);
    cover.appendChild(topRow);
    topRow.layoutSizingHorizontal = "FILL";
    const mid = autoLayout("VERTICAL", { name: "Title Block", gap: 16 });
    mid.appendChild(makeText("KURIVA \u2014 Prototype 1 \u2014 Discovery & Affiliate Links", fonts.bold, 40, "#F8F8FC", { lineHeight: 48, wrapWidth: 1e3 }));
    mid.appendChild(makeText(BRAND.tagline, fonts.semiBold, 20, "#FF6B4A", { lineHeight: 28 }));
    mid.appendChild(
      makeText(
        "Mobile UI System (390 \xD7 844) \xB7 Light Screens 01\u201311 + Dark Theme variants D01\u2013D08 \xB7 Reusable components, Inter typography, Light & Dark tokens and 8px spacing.",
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
  function buildComponentsPage(page, fonts, colors) {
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
    placeSection("Buttons", [primaryBtn, secondaryBtn]);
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
    const socialPostCard = figma.createComponent();
    socialPostCard.name = "Card / Social Post";
    socialPostCard.layoutMode = "VERTICAL";
    socialPostCard.primaryAxisSizingMode = "AUTO";
    socialPostCard.counterAxisSizingMode = "FIXED";
    socialPostCard.resize(390, 100);
    socialPostCard.fills = [boundPaint("#FFFFFF", colors["bg/surface"])];
    socialPostCard.strokes = [boundPaint("#E4E3F0", colors["border/subtle"])];
    socialPostCard.strokeWeight = 1;
    socialPostCard.strokeTopWeight = 0;
    socialPostCard.strokeLeftWeight = 0;
    socialPostCard.strokeRightWeight = 0;
    socialPostCard.strokeBottomWeight = 1;
    const socialPostSample = buildSocialPostNode(
      HOME_FEED_POSTS[1],
      fonts,
      colors,
      { disclosureCompact },
      { largePhotoHeight: 240 }
    );
    for (const child of [...socialPostSample.frame.children]) {
      socialPostCard.appendChild(child);
    }
    socialPostSample.frame.remove();
    placeSection("Social Post Card", [socialPostCard]);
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
    return {
      logoFull,
      logoMark,
      primaryBtn,
      secondaryBtn,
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
      socialPostCard,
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
    const photoH = opts.largePhotoHeight ?? 312;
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
    const likeItem = autoLayout("HORIZONTAL", { gap: 5, counterAlign: "CENTER" });
    likeItem.appendChild(makeIcon("heart", "#14122B", 20));
    likeItem.appendChild(makeText(post.likes, fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
    leftActs.appendChild(likeItem);
    const commItem = autoLayout("HORIZONTAL", { gap: 5, counterAlign: "CENTER" });
    commItem.appendChild(makeIcon("comment", "#14122B", 20));
    commItem.appendChild(makeText(post.comments, fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
    leftActs.appendChild(commItem);
    leftActs.appendChild(makeIcon("share", "#14122B", 20));
    actions.appendChild(leftActs);
    actions.appendChild(makeIcon("bookmark", "#14122B", 20));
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
      body.appendChild(lib.disclosureCompact.createInstance());
    }
    card.appendChild(body);
    body.layoutSizingHorizontal = "FILL";
    return { frame: card, productChip, mediaFrame: media };
  }
  async function buildScreensPage(page, fonts, colors, lib, darkCtx) {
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
    for (const post of HOME_FEED_POSTS) {
      const built = buildSocialPostNode(post, fonts, colors, lib, { largePhotoHeight: 288 });
      s02Scroll.appendChild(built.frame);
      if (post.id === "post-fashion-shopping") {
        homeShoppingPostTarget = built.frame;
      }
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
    const pdLike = autoLayout("HORIZONTAL", { gap: 6, counterAlign: "CENTER" });
    pdLike.appendChild(makeIcon("heartFilled", "#FF6B4A", 20));
    pdLike.appendChild(makeText("1,840 likes", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    pdLeft.appendChild(pdLike);
    const pdComm = autoLayout("HORIZONTAL", { gap: 6, counterAlign: "CENTER" });
    pdComm.appendChild(makeIcon("comment", "#14122B", 20));
    pdComm.appendChild(makeText("64 comments", fonts.semiBold, 13, "#14122B", { colorVar: colors["text/primary"] }));
    pdLeft.appendChild(pdComm);
    pdActions.appendChild(pdLeft);
    const pdRight = autoLayout("HORIZONTAL", { gap: 14, counterAlign: "CENTER" });
    pdRight.appendChild(makeIcon("share", "#14122B", 20));
    pdRight.appendChild(makeIcon("bookmarkFilled", "#3A2FD0", 20));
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
    pdBody.appendChild(lib.disclosureFull.createInstance());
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
    let fashionCatCardInst;
    for (const cat of CATEGORIES_5) {
      const card = lib.categoryCard.createInstance();
      card.fills = [gradPaint(cat.gradFrom, cat.gradTo)];
      const props = card.componentProperties;
      const tKey = Object.keys(props).find((k) => k.startsWith("Title"));
      const cKey = Object.keys(props).find((k) => k.startsWith("Count"));
      if (tKey && cKey) card.setProperties({ [tKey]: cat.name, [cKey]: cat.count });
      catGrid.appendChild(card);
      if (cat.id === "fashion") fashionCatCardInst = card;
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
    const fashionOrdinary = {
      id: "fashion-ordinary",
      authorName: "Rahul Verma",
      authorHandle: "@rahulwears",
      authorInitials: "RV",
      authorType: "Creator",
      verified: false,
      category: "Fashion",
      time: "4h",
      caption: "Three ways to layer an unbleached cotton overshirt for humid evenings \u2014 using pieces already in your wardrobe, zero links.",
      likes: "742",
      comments: "29",
      photoLabel: "Non-Shopping Creator Post \xB7 Everyday Styling Notes",
      gradFrom: "#14122B",
      gradTo: "#3A2FD0",
      isShopping: false
    };
    s05Scroll.appendChild(buildSocialPostNode(fashionOrdinary, fonts, colors, lib, { largePhotoHeight: 200 }).frame);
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
    const s06ReportIconBtn = autoLayout("HORIZONTAL", {
      name: "Report Listing Icon",
      padding: 6,
      radius: 999,
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])]
    });
    s06ReportIconBtn.appendChild(makeIcon("flag", "#D84727", 16));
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
    const s07Badge = autoLayout("HORIZONTAL", {
      gap: 6,
      padding: [6, 12, 6, 12],
      radius: 999,
      counterAlign: "CENTER",
      fill: [boundPaint("#FFF0EC", colors["bg/coralSoft"])]
    });
    s07Badge.appendChild(makeIcon("arrowUpRight", "#D84727", 14));
    s07Badge.appendChild(makeText("Leaving KURIVA", fonts.semiBold, 12, "#D84727", { colorVar: colors["text/coral"] }));
    s07Modal.appendChild(s07Badge);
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
    const backToKurivaPill = autoLayout("HORIZONTAL", {
      name: "Back to KURIVA",
      padding: [6, 10, 6, 10],
      radius: 999,
      fill: [solid("#3A2FD0")]
    });
    backToKurivaPill.appendChild(makeText("\u2190 KURIVA", fonts.semiBold, 11, "#FFFFFF"));
    mockBanner.appendChild(backToKurivaPill);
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
      const cRow = autoLayout("HORIZONTAL", {
        name: `Collection / ${col.name}`,
        padding: 12,
        radius: 12,
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER",
        fill: [boundPaint(col.selected ? "#F8F8FC" : "#FFFFFF", col.selected ? colors["bg/canvas"] : colors["bg/surface"])],
        stroke: [boundPaint(col.selected ? "#3A2FD0" : "#E4E3F0", col.selected ? colors["primary/default"] : colors["border/subtle"])],
        strokeWeight: col.selected ? 1.5 : 1
      });
      const cLeft = autoLayout("VERTICAL", { gap: 2 });
      cLeft.appendChild(makeText(col.name, fonts.semiBold, 14, "#14122B", { colorVar: colors["text/primary"] }));
      cLeft.appendChild(makeText(`${col.category} \xB7 ${col.count}`, fonts.regular, 11, "#7E7B99", { colorVar: colors["text/tertiary"] }));
      cRow.appendChild(cLeft);
      const checkCircle = autoLayout("HORIZONTAL", {
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 999,
        fill: col.selected ? [solid("#3A2FD0")] : [],
        stroke: col.selected ? void 0 : [solid("#CECCE0")]
      });
      checkCircle.resize(24, 24);
      checkCircle.primaryAxisSizingMode = "FIXED";
      checkCircle.counterAxisSizingMode = "FIXED";
      if (col.selected) checkCircle.appendChild(makeIcon("check", "#FFFFFF", 14));
      cRow.appendChild(checkCircle);
      s09Sheet.appendChild(cRow);
      cRow.layoutSizingHorizontal = "FILL";
    }
    const s09SaveBtn = lib.primaryBtn.createInstance();
    const s9Key = Object.keys(s09SaveBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s9Key) s09SaveBtn.setProperties({ [s9Key]: "Save to Fashion Inspiration" });
    s09Sheet.appendChild(s09SaveBtn);
    s09SaveBtn.layoutSizingHorizontal = "FILL";
    s09Wrap.appendChild(s09Sheet);
    s09Sheet.layoutSizingHorizontal = "FILL";
    const s10 = makeScreenFrame("10 \u2014 Report Listing", 9, "#14122B", colors["brand/navy"]);
    const s10Wrap = autoLayout("VERTICAL", {
      name: "Report Sheet Backdrop",
      align: "MAX",
      fill: [solid("#14122B", 0.72)]
    });
    s10Wrap.resize(screenW, screenH);
    s10Wrap.primaryAxisSizingMode = "FIXED";
    s10Wrap.counterAxisSizingMode = "FIXED";
    s10.appendChild(s10Wrap);
    const s10TopContext = autoLayout("VERTICAL", { padding: [48, 24, 16, 24], gap: 6 });
    s10TopContext.appendChild(makeText("Dimmed Product Details behind report menu", fonts.medium, 12, "#BCB9D8"));
    s10TopContext.appendChild(makeText(`${prod.title} \xB7 ${prod.partnerName}`, fonts.semiBold, 13, "#F8F8FC"));
    s10Wrap.appendChild(s10TopContext);
    s10TopContext.layoutSizingHorizontal = "FILL";
    s10TopContext.layoutSizingVertical = "FILL";
    const s10Sheet = autoLayout("VERTICAL", {
      name: "Report Bottom Sheet",
      gap: 12,
      padding: [12, 24, 28, 24],
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])]
    });
    s10Sheet.resize(screenW, 100);
    s10Sheet.counterAxisSizingMode = "FIXED";
    s10Sheet.topLeftRadius = 24;
    s10Sheet.topRightRadius = 24;
    const s10HandleRow = autoLayout("HORIZONTAL", { align: "CENTER" });
    const s10Handle = figma.createRectangle();
    s10Handle.name = "Sheet Handle";
    s10Handle.resize(40, 4);
    s10Handle.cornerRadius = 999;
    s10Handle.fills = [boundPaint("#CECCE0", colors["border/strong"])];
    s10HandleRow.appendChild(s10Handle);
    s10Sheet.appendChild(s10HandleRow);
    s10HandleRow.layoutSizingHorizontal = "FILL";
    const s10Hdr = autoLayout("HORIZONTAL", { align: "SPACE_BETWEEN", counterAlign: "CENTER" });
    s10Hdr.appendChild(makeText("Report this listing", fonts.bold, 18, "#14122B", { colorVar: colors["text/primary"] }));
    const s10CloseBtn = autoLayout("HORIZONTAL", {
      name: "Report Close",
      padding: 6,
      radius: 999,
      fill: [boundPaint("#EFEFF7", colors["bg/muted"])]
    });
    s10CloseBtn.appendChild(makeIcon("close", "#14122B", 16));
    s10Hdr.appendChild(s10CloseBtn);
    s10Sheet.appendChild(s10Hdr);
    s10Hdr.layoutSizingHorizontal = "FILL";
    s10Sheet.appendChild(
      makeText("Help us keep KURIVA safe. Choose the reason that best describes the problem with this listing.", fonts.regular, 13, "#52506E", {
        colorVar: colors["text/secondary"],
        lineHeight: 19,
        wrapWidth: 342
      })
    );
    const s10Context = autoLayout("HORIZONTAL", {
      name: "Reported Listing Context",
      gap: 10,
      padding: 10,
      radius: 12,
      counterAlign: "CENTER",
      fill: [boundPaint("#F8F8FC", colors["bg/canvas"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s10Context.appendChild(makeIcon("flag", "#D84727", 16));
    const s10ContextTxt = makeText(`${prod.title} \xB7 ${prod.partnerName}`, fonts.semiBold, 12, "#14122B", {
      colorVar: colors["text/primary"]
    });
    s10ContextTxt.layoutSizingHorizontal = "FILL";
    s10Context.appendChild(s10ContextTxt);
    s10Sheet.appendChild(s10Context);
    s10Context.layoutSizingHorizontal = "FILL";
    const reportReasons = [
      "Misleading or inaccurate listing",
      "Spam or repetitive content",
      "Undisclosed affiliate link",
      "Unsafe or counterfeit product",
      "Something else"
    ];
    for (const [idx, reason] of reportReasons.entries()) {
      const selected = idx === 0;
      const row = autoLayout("HORIZONTAL", {
        name: `Reason / ${reason}`,
        gap: 10,
        padding: [10, 12, 10, 12],
        radius: 12,
        counterAlign: "CENTER",
        fill: [selected ? boundPaint("#ECEAFF", colors["bg/indigoSoft"]) : boundPaint("#FFFFFF", colors["bg/surface"])],
        stroke: [selected ? boundPaint("#3A2FD0", colors["primary/default"]) : boundPaint("#E4E3F0", colors["border/subtle"])],
        strokeWeight: selected ? 1.5 : 1
      });
      const radio = autoLayout("HORIZONTAL", {
        name: "Radio",
        align: "CENTER",
        counterAlign: "CENTER",
        radius: 999,
        fill: selected ? [boundPaint("#3A2FD0", colors["primary/default"])] : [],
        stroke: selected ? void 0 : [boundPaint("#CECCE0", colors["border/strong"])]
      });
      radio.resize(20, 20);
      radio.primaryAxisSizingMode = "FIXED";
      radio.counterAxisSizingMode = "FIXED";
      if (selected) radio.appendChild(makeIcon("check", "#FFFFFF", 12));
      row.appendChild(radio);
      row.appendChild(
        makeText(reason, selected ? fonts.semiBold : fonts.medium, 13, "#14122B", { colorVar: colors["text/primary"] })
      );
      s10Sheet.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
    }
    const s10SubmitBtn = lib.primaryBtn.createInstance();
    s10SubmitBtn.name = "Submit Report Button";
    const s10SubmitKey = Object.keys(s10SubmitBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s10SubmitKey) s10SubmitBtn.setProperties({ [s10SubmitKey]: "Submit report" });
    s10Sheet.appendChild(s10SubmitBtn);
    s10SubmitBtn.layoutSizingHorizontal = "FILL";
    const s10CancelBtn = lib.secondaryBtn.createInstance();
    s10CancelBtn.name = "Cancel Report Button";
    const s10CancelKey = Object.keys(s10CancelBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s10CancelKey) s10CancelBtn.setProperties({ [s10CancelKey]: "Cancel" });
    s10Sheet.appendChild(s10CancelBtn);
    s10CancelBtn.layoutSizingHorizontal = "FILL";
    s10Wrap.appendChild(s10Sheet);
    s10Sheet.layoutSizingHorizontal = "FILL";
    const s11 = makeScreenFrame("11 \u2014 Report Received", 10);
    const s11Col = autoLayout("VERTICAL", {
      name: "Report Received Content",
      gap: 0,
      padding: [0, 24, 32, 24],
      align: "SPACE_BETWEEN"
    });
    s11Col.resize(screenW, screenH);
    s11Col.primaryAxisSizingMode = "FIXED";
    s11Col.counterAxisSizingMode = "FIXED";
    s11.appendChild(s11Col);
    s11Col.appendChild(makeStatusBar(fonts, colors));
    const s11Mid = autoLayout("VERTICAL", {
      name: "Confirmation Body",
      gap: 16,
      counterAlign: "CENTER",
      padding: [8, 0, 0, 0]
    });
    const s11Icon = autoLayout("HORIZONTAL", {
      name: "Success Icon",
      align: "CENTER",
      counterAlign: "CENTER",
      radius: 999,
      fill: [boundPaint("#E7F6EF", colors["bg/successSoft"])]
    });
    s11Icon.resize(88, 88);
    s11Icon.primaryAxisSizingMode = "FIXED";
    s11Icon.counterAxisSizingMode = "FIXED";
    s11Icon.appendChild(makeIcon("shieldCheck", "#137A55", 38));
    s11Mid.appendChild(s11Icon);
    s11Mid.appendChild(
      makeText("Report received", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"], lineHeight: 30 })
    );
    s11Mid.appendChild(
      makeText(
        `Thanks for flagging this listing. Our Trust & Safety team will review ${prod.title} and take action if it breaks our guidelines.`,
        fonts.regular,
        14,
        "#52506E",
        { colorVar: colors["text/secondary"], lineHeight: 21, align: "CENTER", wrapWidth: 310 }
      )
    );
    const s11Card = autoLayout("VERTICAL", {
      name: "Report Summary",
      gap: 0,
      padding: 16,
      radius: 16,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    s11Card.resize(342, 100);
    s11Card.counterAxisSizingMode = "FIXED";
    const reportSummaryRows = [
      ["Reported listing", prod.title],
      ["Partner", prod.partnerName],
      ["Reason", reportReasons[0]],
      ["Reference", "KRV-4821"]
    ];
    for (const [idx, [rowKey, rowVal]] of reportSummaryRows.entries()) {
      if (idx > 0) {
        const divider = figma.createRectangle();
        divider.name = "Divider";
        divider.resize(310, 1);
        divider.fills = [boundPaint("#E4E3F0", colors["border/subtle"])];
        s11Card.appendChild(divider);
        divider.layoutSizingHorizontal = "FILL";
      }
      const row = autoLayout("HORIZONTAL", {
        padding: [10, 0, 10, 0],
        align: "SPACE_BETWEEN",
        counterAlign: "CENTER"
      });
      row.appendChild(makeText(rowKey, fonts.regular, 12, "#52506E", { colorVar: colors["text/secondary"] }));
      row.appendChild(makeText(rowVal, fonts.semiBold, 12, "#14122B", { colorVar: colors["text/primary"] }));
      s11Card.appendChild(row);
      row.layoutSizingHorizontal = "FILL";
    }
    s11Mid.appendChild(s11Card);
    s11Card.layoutSizingHorizontal = "FILL";
    s11Mid.appendChild(
      makeText("We usually respond within 2 business days. Your report stays private.", fonts.regular, 11, "#7E7B99", {
        colorVar: colors["text/tertiary"],
        lineHeight: 16,
        align: "CENTER",
        wrapWidth: 300
      })
    );
    s11Col.appendChild(s11Mid);
    s11Mid.layoutSizingHorizontal = "FILL";
    const s11Footer = autoLayout("VERTICAL", { name: "Confirmation Actions", gap: 10 });
    const s11BackBtn = lib.primaryBtn.createInstance();
    s11BackBtn.name = "Back to Listing Button";
    const s11BackKey = Object.keys(s11BackBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s11BackKey) s11BackBtn.setProperties({ [s11BackKey]: "Back to listing" });
    s11Footer.appendChild(s11BackBtn);
    s11BackBtn.layoutSizingHorizontal = "FILL";
    const s11HomeBtn = lib.secondaryBtn.createInstance();
    s11HomeBtn.name = "Return Home Button";
    const s11HomeKey = Object.keys(s11HomeBtn.componentProperties).find((k) => k.startsWith("Label"));
    if (s11HomeKey) s11HomeBtn.setProperties({ [s11HomeKey]: "Return to Home" });
    s11Footer.appendChild(s11HomeBtn);
    s11HomeBtn.layoutSizingHorizontal = "FILL";
    s11Col.appendChild(s11Footer);
    s11Footer.layoutSizingHorizontal = "FILL";
    const navTo = (destId) => [
      {
        trigger: { type: "ON_CLICK" },
        actions: [
          {
            type: "NODE",
            destinationId: destId,
            navigation: "NAVIGATE",
            transition: { type: "SMART_ANIMATE", easing: { type: "EASE_OUT" }, duration: 0.25 },
            preserveScrollPosition: false
          }
        ]
      }
    ];
    const safeReact = async (node, destId) => {
      if (!node || !("setReactionsAsync" in node)) return;
      try {
        await node.setReactionsAsync(navTo(destId));
      } catch {
      }
    };
    await safeReact(continueBtn, s02.id);
    await safeReact(homeShoppingPostTarget, s03.id);
    await safeReact(pdBack, s02.id);
    await safeReact(fashionCatCardInst, s05.id);
    await safeReact(cfTitleRow, s04.id);
    await safeReact(pdTagChip, s06.id);
    await safeReact(firstFashionProductCard, s06.id);
    await safeReact(s05ShoppingPost.productChip, s06.id);
    await safeReact(s06Back, s05.id);
    await safeReact(viewAtPartnerBtn, s07.id);
    await safeReact(saveProductBtn, s09.id);
    await safeReact(s06TopSaveBtn, s09.id);
    await safeReact(s07ContinueBtn, s08.id);
    await safeReact(s07CancelBtn, s06.id);
    await safeReact(backToKurivaPill, s06.id);
    await safeReact(s09CloseBtn, s06.id);
    await safeReact(s09SaveBtn, s06.id);
    await safeReact(s06ReportIconBtn, s10.id);
    await safeReact(reportTextBtn, s10.id);
    await safeReact(s10CloseBtn, s06.id);
    await safeReact(s10CancelBtn, s06.id);
    await safeReact(s10SubmitBtn, s11.id);
    await safeReact(s11BackBtn, s06.id);
    await safeReact(s11HomeBtn, s02.id);
    for (const nav of [s02Nav, s03Nav, s04Nav, s05Nav, s06Nav]) {
      const homeTab = nav.findOne((n) => n.name === "Tab / Home");
      const expTab = nav.findOne((n) => n.name === "Tab / Explore");
      await safeReact(homeTab, s02.id);
      await safeReact(expTab, s04.id);
    }
    const darkRowY = 80 + screenH + 180;
    const darkSpecs = [
      { name: "D01 \u2014 Home \xB7 Dark", source: s02 },
      { name: "D02 \u2014 Explore \xB7 Dark", source: s04 },
      { name: "D03 \u2014 Category Feed \xB7 Dark", source: s05 },
      { name: "D04 \u2014 Product Details \xB7 Dark", source: s06 },
      { name: "D05 \u2014 Leaving KURIVA \xB7 Dark", source: s07 },
      { name: "D06 \u2014 Save Sheet \xB7 Dark", source: s09 },
      { name: "D07 \u2014 Report Listing \xB7 Dark", source: s10 },
      { name: "D08 \u2014 Report Received \xB7 Dark", source: s11 }
    ];
    const darkClones = darkSpecs.map((spec, i) => {
      let clone;
      try {
        clone = spec.source.clone();
      } catch {
        clone = spec.source;
      }
      clone.name = spec.name;
      page.appendChild(clone);
      clone.x = 40 + i * (screenW + gap);
      clone.y = darkRowY;
      if (clone !== spec.source) applyDarkToClone(clone, darkCtx);
      return { source: spec.source, clone };
    });
    const darkDestByLightId = {};
    for (const { source, clone } of darkClones) darkDestByLightId[source.id] = clone.id;
    for (const { clone, source } of darkClones) {
      if (clone !== source) await mirrorReactions(source, clone, darkDestByLightId);
    }
    const lightRowLabel = makeText("Light theme \xB7 Screens 01\u201311", fonts.bold, 18, "#14122B", {
      colorVar: colors["text/primary"]
    });
    lightRowLabel.x = 40;
    lightRowLabel.y = 28;
    page.appendChild(lightRowLabel);
    const darkRowLabel = makeText("Dark theme \xB7 D01\u2013D08 \xB7 dark tokens applied, prototype links mirrored", fonts.bold, 18, "#14122B", {
      colorVar: colors["text/primary"]
    });
    darkRowLabel.x = 40;
    darkRowLabel.y = darkRowY - 44;
    page.appendChild(darkRowLabel);
    return {
      linksSummary: [
        ["01 \u2014 Onboarding", "Continue button", "Tap", "02 \u2014 Home"],
        ["02 \u2014 Home", "Fashion shopping post", "Tap", "03 \u2014 Post Detail"],
        ["03 \u2014 Post Detail", "Back arrow / Post header", "Tap", "02 \u2014 Home"],
        ["03 \u2014 Post Detail", "Product tag chip", "Tap", "06 \u2014 Product Card / Details"],
        ["04 \u2014 Explore", "Category card \xB7 Fashion", "Tap", "05 \u2014 Category Feed (Fashion)"],
        ["05 \u2014 Category Feed", "Back arrow", "Tap", "04 \u2014 Explore"],
        ["05 \u2014 Category Feed", "Product card / Shopping tag", "Tap", "06 \u2014 Product Card / Details"],
        ["06 \u2014 Product Details", "View at Atelier Veda (after affiliate label)", "Tap", "07 \u2014 Leaving KURIVA"],
        ["06 \u2014 Product Details", "Save product / Bookmark icon", "Tap", "09 \u2014 Save Sheet"],
        ["06 \u2014 Product Details", "Flag icon / Report listing button", "Tap", "10 \u2014 Report Listing"],
        ["07 \u2014 Leaving KURIVA", "Continue", "Tap", "08 \u2014 Mock Partner Page"],
        ["07 \u2014 Leaving KURIVA", "Cancel", "Tap", "06 \u2014 Product Card / Details"],
        ["08 \u2014 Mock Partner Page", "\u2190 KURIVA", "Tap", "06 \u2014 Product Card / Details"],
        ["09 \u2014 Save Sheet", "Save / Close", "Tap", "06 \u2014 Product Card / Details"],
        ["10 \u2014 Report Listing", "Submit report", "Tap", "11 \u2014 Report Received"],
        ["10 \u2014 Report Listing", "Cancel / Close", "Tap", "06 \u2014 Product Card / Details"],
        ["11 \u2014 Report Received", "Back to listing", "Tap", "06 \u2014 Product Card / Details"],
        ["11 \u2014 Report Received", "Return to Home", "Tap", "02 \u2014 Home"],
        ["02\u201306 (bottom nav)", "Home / Explore tabs", "Tap", "02 \u2014 Home / 04 \u2014 Explore (Reels, Create, Profile inactive)"],
        ["D01\u2013D08 (dark variants)", "Same controls as their light screens", "Tap", "Mirrored dark destinations (or light where no dark variant exists)"]
      ]
    };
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
    lf.appendChild(makeText("04 \u2014 Prototype Links (Screens 01\u201311 + Dark D01\u2013D08)", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"] }));
    lf.appendChild(
      makeText(
        "All primary flows are wired with Smart Animate (250ms) inside 03 \u2014 Screens. Dark variants D01\u2013D08 mirror the same links: destinations with a dark variant point to the dark frame, destinations without one fall back to the light frame. Reels, Create and Profile tabs are intentionally inactive; Reels is labelled Coming Soon (prototype scope).",
        fonts.regular,
        13,
        "#52506E",
        { colorVar: colors["text/secondary"], wrapWidth: 900, lineHeight: 19 }
      )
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
  function buildTestNotesPage(notesPage, fonts, colors) {
    clearGeneratedFrames(notesPage);
    const nf = autoLayout("VERTICAL", {
      name: "05 \u2014 Test Notes & Consistency Checklist",
      gap: 16,
      padding: 40,
      radius: 20,
      fill: [boundPaint("#FFFFFF", colors["bg/surface"])],
      stroke: [boundPaint("#E4E3F0", colors["border/subtle"])]
    });
    nf.resize(980, 100);
    nf.counterAxisSizingMode = "FIXED";
    nf.appendChild(makeText("05 \u2014 Test Notes & Prototype 1 Rules", fonts.bold, 24, "#14122B", { colorVar: colors["text/primary"] }));
    const notes = [
      "\u2022 Equal 5-category representation: Fashion, Travel, Food, Lifestyle, Technology appear equally in Onboarding, Home feed, and Explore grid.",
      "\u2022 Home feed authenticity: Single-column Instagram-style feed mixes ordinary inspirational posts and selective shopping posts \u2014 never a product catalogue or category grid.",
      '\u2022 Affiliate trust rule 1: Affiliate Link disclosure always appears BEFORE the external "View at Atelier Veda" button on Screen 06.',
      '\u2022 Affiliate trust rule 2: Demo verification badges explicitly state "Demo partner (prototype)" so they never imply real-world verification.',
      "\u2022 Affiliate trust rule 3: Screen 07 (Leaving KURIVA) is always shown before Screen 08 (MOCK PARTNER SITE), with destination URL clearly identified.",
      "\u2022 Report & safety: Accessible Report Listing flag icon & button on Screen 06 lead to Screen 10 (Report Listing: reason list, Submit / Cancel) and Screen 11 (Report Received: reference KRV-4821, Back to listing / Return to Home). Screen 08 is clearly marked MOCK PARTNER SITE with no real checkout/payment.",
      "\u2022 Consistent 5-tab navigation: Home, Reels (disabled + Coming Soon), Create, Explore, Profile across Screens 02\u201306. Only Home and Explore are wired in Prototype 1.",
      '\u2022 Dark theme: D01\u2013D08 mirror light Screens 02, 04, 05, 06, 07, 09, 10 and 11. Colours use the Dark column of the semantic tokens (real variable mode when the plan supports multiple modes, otherwise a separate "Color \u2014 Dark" collection). Links on dark frames are re-pointed to dark destinations where one exists; Post Detail, Mock Partner Page and Onboarding have no dark variant in Prototype 1 and fall back to their light frames.',
      "\u2022 Component inventory (02 \u2014 Components): Button / Primary, Button / Secondary, Card / Social Post, Card / Product, Header / Creator Profile, Header / Business Profile, Card / Category, Input / Search Bar, Nav / Bottom 5-Tab, Badge / Affiliate Disclosure, Badge / Verified Partner, Sheet / Save Collection, Menu / Report Listing (+ Logo, Chip / Interest and supporting variants).",
      '\u2022 Test checklist: (1) 01 Continue \u2192 02 Home. (2) 02 fashion post \u2192 03 Post Detail \u2192 product tag \u2192 06 Product Details. (3) 04 Explore \u2192 Fashion card \u2192 05 Category Feed \u2192 product card \u2192 06. (4) 06 shows affiliate disclosure above "View at Atelier Veda" \u2192 07 Leaving KURIVA \u2192 Continue \u2192 08 Mock Partner Page \u2192 "\u2190 KURIVA" returns to 06. (5) 06 Save product / bookmark \u2192 09 Save Sheet \u2192 Save or Close returns to 06. (6) 06 flag icon or Report listing \u2192 10 Report Listing \u2192 Submit report \u2192 11 Report Received \u2192 Back to listing (06) / Return to Home (02). (7) Bottom nav Home / Explore works on 02\u201306. (8) Repeat on D01\u2013D08 and confirm dark surfaces, text contrast and mirrored links.',
      "\u2022 Out of scope for Prototype 1: Reels/Create/Profile content, real search, real auth, real checkout/payment, real partner handoff, live reporting backend."
    ];
    for (const n of notes) {
      nf.appendChild(makeText(n, fonts.regular, 14, "#14122B", { colorVar: colors["text/primary"], lineHeight: 20, wrapWidth: 900 }));
    }
    notesPage.appendChild(nf);
  }
  async function main() {
    const fonts = await resolveInterFonts();
    const pages = await ensurePages();
    const { colors, multiModeSupported, darkContext } = await ensureTokens();
    await ensureStyles(fonts);
    await figma.setCurrentPageAsync(pages["00 \u2014 Cover"]);
    buildCoverPage(pages["00 \u2014 Cover"], fonts, colors);
    await figma.setCurrentPageAsync(pages["01 \u2014 Foundations"]);
    buildFoundationsPage(pages["01 \u2014 Foundations"], fonts, colors, multiModeSupported);
    await figma.setCurrentPageAsync(pages["02 \u2014 Components"]);
    const lib = buildComponentsPage(pages["02 \u2014 Components"], fonts, colors);
    await figma.setCurrentPageAsync(pages["03 \u2014 Screens"]);
    const { linksSummary } = await buildScreensPage(pages["03 \u2014 Screens"], fonts, colors, lib, darkContext);
    await figma.setCurrentPageAsync(pages["04 \u2014 Prototype Links"]);
    buildPrototypeLinksPage(pages["04 \u2014 Prototype Links"], fonts, colors, linksSummary);
    await figma.setCurrentPageAsync(pages["05 \u2014 Test Notes"]);
    buildTestNotesPage(pages["05 \u2014 Test Notes"], fonts, colors);
    await figma.setCurrentPageAsync(pages["03 \u2014 Screens"]);
    figma.viewport.scrollAndZoomIntoView(pages["03 \u2014 Screens"].children);
    figma.notify("KURIVA Prototype 1 created: Foundations, 13+ Components, Screens 01\u201311 + Dark D01\u2013D08.");
    figma.closePlugin();
  }
  main().catch((err) => {
    figma.notify(`KURIVA Plugin Error: ${err?.message ?? String(err)}`, { error: true, timeout: 8e3 });
    figma.closePlugin();
  });
})();
