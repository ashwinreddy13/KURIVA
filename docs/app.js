(function () {
  'use strict';

  var LOGO_SVG =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1320 350" fill="none"><g fill="currentColor"><path d="M 58.844 59.339 C 48.049 63.357, 38.839 72.003, 33.640 83 L 30.568 89.500 30.034 123.500 C 29.740 142.200, 29.627 168.892, 29.783 182.815 L 30.066 208.130 36.749 202.879 C 40.424 199.991, 44.796 196.372, 46.465 194.838 C 48.134 193.303, 52.425 189.524, 56 186.440 C 59.575 183.356, 63.625 179.822, 65 178.587 C 68.689 175.273, 94.359 153.321, 101.630 147.263 C 106.544 143.169, 108.161 141.115, 109.038 137.858 C 109.768 135.147, 110.032 125.801, 109.794 111.096 C 109.469 91.041, 109.194 87.920, 107.345 83.343 C 104.084 75.266, 97.688 67.885, 89.656 62.929 C 82.622 58.588, 82.408 58.530, 72.517 58.256 C 65.889 58.072, 61.263 58.438, 58.844 59.339 M 201.500 99.451 C 198.200 100.142, 194.327 101.187, 192.893 101.774 C 189.380 103.213, 180.909 108.875, 173 115.071 C 166.385 120.253, 154.437 129.478, 148.481 134 C 143.467 137.807, 134.463 145.029, 114.196 161.500 C 104.045 169.750, 94.316 177.625, 92.576 179 C 74.787 193.062, 47.596 216.851, 43.871 221.609 C 38.501 228.470, 33.043 238.992, 30.516 247.356 C 29.129 251.948, 28.858 255.400, 29.260 263.356 C 29.823 274.488, 31.463 280.145, 36.117 287.001 C 40.498 293.457, 45.916 297.037, 52.262 297.668 C 56.713 298.112, 58.286 297.762, 62.727 295.345 C 65.602 293.780, 75.992 285.075, 85.817 276 C 103.238 259.909, 110.080 253.852, 127.052 239.500 C 131.605 235.650, 139.711 228.675, 145.067 224 C 150.422 219.325, 158.085 212.800, 162.097 209.500 C 166.108 206.200, 171.889 201.248, 174.945 198.496 C 181.884 192.245, 202.964 174.363, 207.413 170.954 C 209.240 169.553, 211.412 167.753, 212.239 166.954 C 213.066 166.154, 217.738 162.125, 222.622 158 C 241.174 142.328, 244 138.012, 244 125.349 C 244 119.155, 242.645 115.537, 238 109.334 C 235.298 105.725, 228.226 101.831, 220.864 99.898 C 212.661 97.744, 209.957 97.682, 201.500 99.451 M 768 107 L 744.500 107.500 744.500 179.667 C 744.500 219.358, 744.797 252.130, 745.159 252.492 C 745.970 253.303, 778.789 253.544, 779.588 252.745 C 779.905 252.429, 780.190 235.469, 780.223 215.057 C 780.256 194.644, 780.557 177.779, 780.892 177.577 C 781.226 177.376, 786.835 183.908, 793.355 192.091 C 807.105 209.348, 819.395 224.157, 829.419 235.544 C 833.313 239.969, 837.609 245.070, 838.965 246.880 C 843.371 252.763, 845.041 253.134, 867.588 253.239 C 878.814 253.291, 888.111 253.093, 888.249 252.798 C 888.387 252.502, 882.207 245.115, 874.516 236.381 C 856.171 215.548, 854.676 213.887, 846.823 205.610 C 843.151 201.740, 840.328 198.278, 840.551 197.918 C 840.773 197.558, 842.855 196.959, 845.176 196.588 C 852.361 195.439, 862.046 190.114, 868.272 183.888 C 879.540 172.620, 883.835 158.030, 880.386 142.739 C 878.204 133.067, 876.055 129.114, 869.235 122.235 C 857.273 110.168, 846.441 107.189, 813 106.770 C 801.175 106.621, 780.925 106.725, 768 107 M 400.599 107.840 C 400.180 108.517, 399.774 193.828, 399.959 242.274 L 400 253.048 416.750 252.774 L 433.500 252.500 433.765 222.688 L 434.030 192.875 452.029 209.688 C 486.622 242, 494.522 249.192, 497.500 251.086 C 500.225 252.817, 502.589 252.993, 523.250 252.996 C 535.763 252.998, 546.002 252.662, 546.005 252.250 C 546.013 251.061, 496.265 204.183, 475.229 185.557 C 469.053 180.088, 464 175.353, 464 175.035 C 464 174.716, 467.451 171.540, 471.670 167.978 C 475.888 164.415, 482.799 158.575, 487.028 155 C 495.116 148.163, 524.025 122.659, 530 117.089 C 531.925 115.295, 534.962 112.687, 536.750 111.295 C 538.538 109.902, 540 108.366, 540 107.881 C 540 107.397, 529.791 107, 517.314 107 L 494.629 107 489.564 111.204 C 483.202 116.485, 469.308 128.954, 452.479 144.484 C 445.318 151.093, 438.272 157.551, 436.823 158.836 L 434.187 161.173 434.319 135.336 C 434.392 121.126, 434.098 108.938, 433.667 108.250 C 433.093 107.335, 428.620 107, 417 107 C 408.265 107, 400.884 107.378, 400.599 107.840 M 565.402 108.394 C 565.098 109.187, 565.022 131.811, 565.234 158.668 L 565.619 207.500 568.301 214.898 C 571.854 224.703, 575.945 230.873, 583.370 237.621 C 597.033 250.040, 614.653 255.217, 642 254.848 C 676.417 254.383, 701.918 237.189, 708.947 209.708 C 710.697 202.863, 710.906 198.030, 711.079 160.311 C 711.185 137.315, 711.210 115.902, 711.135 112.726 L 711 106.953 693.750 107.226 L 676.500 107.500 676 154.500 L 675.500 201.500 672.710 207.182 C 669.427 213.868, 664.700 218.309, 657.046 221.899 C 651.912 224.307, 650.490 224.498, 637.894 224.473 L 624.288 224.447 616.768 220.730 C 608.993 216.887, 605.401 213.317, 602.199 206.250 C 600.702 202.945, 600.441 196.860, 600 155 L 599.500 107.500 582.728 107.226 C 568.860 106.999, 565.860 107.201, 565.402 108.394 M 920.500 107.813 C 918.850 108, 917.168 108.474, 916.761 108.866 C 915.537 110.045, 915.783 251.183, 917.012 252.412 C 917.653 253.053, 923.901 253.519, 932.786 253.589 C 944.580 253.682, 947.847 253.406, 949.250 252.197 C 950.886 250.788, 951 246.074, 951 179.814 C 951 123.996, 950.734 108.851, 949.750 108.531 C 948.041 107.975, 924.219 107.390, 920.500 107.813 M 974.519 108.969 C 974 109.808, 976.525 115.736, 990.715 147 C 992.088 150.025, 995.360 156.775, 997.987 162 C 1000.614 167.225, 1006.599 179.825, 1011.288 190 C 1015.976 200.175, 1021.371 211.650, 1023.276 215.500 C 1025.181 219.350, 1029.125 227.675, 1032.040 234 C 1041.579 254.700, 1040.629 253.949, 1057.300 253.978 C 1066.705 253.994, 1070.862 253.606, 1072.974 252.514 C 1075.362 251.278, 1078.965 244.728, 1094.287 213.764 C 1114.039 173.848, 1132 137.055, 1132 136.510 C 1132 136.326, 1134.718 130.433, 1138.040 123.415 C 1141.363 116.396, 1143.852 110.056, 1143.572 109.327 C 1143.176 108.295, 1139.205 108, 1125.718 108 L 1108.374 108 1105.750 110.750 C 1104.306 112.263, 1101.576 116.650, 1099.683 120.500 C 1097.789 124.350, 1092.081 136.050, 1086.997 146.500 C 1063.565 194.668, 1058.466 204.949, 1057.994 204.973 C 1057.716 204.988, 1056.853 203.537, 1056.077 201.750 C 1055.301 199.963, 1053.135 195.125, 1051.263 191 C 1049.391 186.875, 1047.796 182.713, 1047.717 181.750 C 1047.639 180.787, 1047.281 180, 1046.923 180 C 1046.565 180, 1043.674 174.262, 1040.499 167.250 C 1037.324 160.238, 1031.680 148.200, 1027.957 140.500 C 1024.233 132.800, 1019.594 123.055, 1017.648 118.845 C 1015.702 114.635, 1013.085 110.472, 1011.832 109.595 C 1009.962 108.285, 1006.479 108, 992.337 108 C 982.300 108, 974.868 108.404, 974.519 108.969 M 1191.109 110.081 C 1189.549 111.030, 1186.666 115.253, 1183.939 120.584 C 1176.629 134.875, 1158.062 171.027, 1148.288 190 C 1120.101 244.718, 1116.019 253.070, 1117.239 253.536 C 1118.215 253.909, 1155.406 253.476, 1155.529 253.090 C 1155.544 253.040, 1158.681 246.700, 1162.500 239 L 1169.443 225 1204.033 225 L 1238.624 225 1245.037 238.153 C 1248.564 245.388, 1252.033 251.890, 1252.746 252.603 C 1253.711 253.568, 1258.840 253.912, 1272.852 253.952 C 1283.197 253.981, 1291.942 253.725, 1292.284 253.383 C 1292.626 253.040, 1291.341 249.777, 1289.428 246.130 C 1287.515 242.484, 1282.864 233.200, 1279.093 225.500 C 1270.940 208.853, 1248.064 163.812, 1242.016 152.500 C 1239.663 148.100, 1233.972 136.978, 1229.368 127.784 C 1224.149 117.364, 1220.175 110.629, 1218.814 109.901 C 1217.559 109.229, 1211.761 108.682, 1205.175 108.613 C 1196.312 108.520, 1193.128 108.853, 1191.109 110.081 M 780.213 154.502 L 779.926 175 803.925 175 C 825.696 175, 828.436 174.809, 833.421 172.944 C 842.492 169.550, 847.575 161.618, 846.662 152.282 C 846.028 145.802, 843.681 141.716, 838.698 138.419 C 833.263 134.822, 826.527 134.012, 802 134.007 L 780.500 134.003 780.213 154.502 M 1199.172 166.199 C 1196.313 172.414, 1193.540 178.175, 1193.009 179 C 1192.478 179.825, 1190.039 184.438, 1187.589 189.250 L 1183.135 198 1204.151 198 C 1215.710 198, 1225.017 197.655, 1224.833 197.233 C 1224.650 196.812, 1221.509 190.399, 1217.854 182.983 C 1214.199 175.567, 1209.670 166.214, 1207.789 162.199 L 1204.369 154.898 1199.172 166.199 M 207.517 196.187 C 204.463 197.349, 199.288 201.188, 189.842 209.300 C 186.904 211.823, 179.457 218.193, 173.293 223.456 C 164.005 231.385, 161.974 233.623, 161.430 236.524 C 161.068 238.449, 161.001 240.897, 161.280 241.964 C 161.559 243.031, 161.273 244.138, 160.644 244.423 C 160.015 244.708, 160.251 244.842, 161.168 244.721 C 162.086 244.599, 168.161 249.068, 174.668 254.651 C 187.676 265.810, 214.624 288.492, 221.418 294 C 223.793 295.925, 229.088 300.274, 233.185 303.665 C 252.072 319.295, 268.410 322.663, 285.025 314.351 C 293.048 310.337, 299.644 303.559, 303.539 295.326 C 307.022 287.964, 307.652 281.095, 305.586 273.029 C 302.963 262.791, 299.163 258.508, 274.515 238 C 269.656 233.958, 249.646 217.053, 240.188 209 C 236.635 205.975, 231.278 201.719, 228.284 199.542 C 223.529 196.084, 222.062 195.551, 216.671 195.319 C 213.277 195.172, 209.158 195.563, 207.517 196.187" fill-rule="evenodd"/></g><g fill="#FF6B4A"><path d="M 288 33.764 C 276.969 34.594, 266.439 39.790, 258.021 48.557 C 250.952 55.919, 247.571 62.631, 245.835 72.755 C 243.400 86.959, 247.841 100.841, 258.104 111.104 C 267.036 120.036, 278.621 125.011, 290.432 124.988 C 313.971 124.942, 333.501 107.384, 336.128 83.904 C 337.240 73.963, 336.166 67.653, 331.913 59.141 C 324.093 43.493, 305.038 32.481, 288 33.764" fill-rule="evenodd"/></g></svg>';

  var CATEGORIES = [
    {
      slug: 'fashion',
      label: 'Fashion',
      desc: 'Independent labels & wardrobe staples',
      emoji: '👗',
      subtopics: ['Beauty', 'Linen', 'Accessories', 'Everyday wear'],
    },
    {
      slug: 'travel',
      label: 'Travel',
      desc: 'Heritage stays & slow routes',
      emoji: '🧭',
      subtopics: ['Heritage stays', 'Slow routes', 'Carry-on gear', 'Homestays'],
    },
    {
      slug: 'food',
      label: 'Food',
      desc: 'Roasteries, tastings & kitchen finds',
      emoji: '☕',
      subtopics: ['Coffee', 'Bakeries', 'Tasting flights', 'Pantry'],
    },
    {
      slug: 'lifestyle',
      label: 'Lifestyle',
      desc: 'Home ceramics & daily rituals',
      emoji: '🏺',
      subtopics: ['Home Living', 'Ceramics', 'Wellness', 'Rituals'],
    },
    {
      slug: 'technology',
      label: 'Technology',
      desc: 'Repairable desk & audio gear',
      emoji: '🎧',
      subtopics: ['Audio', 'Desk setups', 'Repairable tech', 'Everyday gadgets'],
    },
  ];

  var PROFILES = {
    u_maya: { id: 'u_maya', username: 'maya.lin', name: 'Maya Lin', role: 'Design & Craft Curator', accountType: 'Creator', initials: 'ML', bg: '#3A2FD0', bio: 'Documenting independent studios, slow travel stays, and tactile everyday objects.' },
    u_arjun: { id: 'u_arjun', username: 'arjun.roams', name: 'Arjun Nair', role: 'Slow Travel & Gear', accountType: 'Creator', initials: 'AN', bg: '#1E6B52', bio: 'Coastal rail routes, boutique homestays, and carry-on-only packing lists.' },
    u_solaris: { id: 'u_solaris', username: 'solaris.roasters', name: 'Solaris Roastery', role: 'Local Coffee Business', accountType: 'Business', initials: 'SR', bg: '#D84727', bio: 'Small-batch single-origin coffee bar & weekend cupping workshops in Bengaluru.' },
    u_kenji: { id: 'u_kenji', username: 'kenji.desk', name: 'Kenji Sato', role: 'Audio & Desk Tech', accountType: 'Creator', initials: 'KS', bg: '#14122B', bio: 'Testing quiet keyboards, acoustic panels, and repairable everyday electronics.' },
    u_claire: { id: 'u_claire', username: 'claire.table', name: 'Claire Moreau', role: 'Home & Rituals', accountType: 'User', initials: 'CM', bg: '#6B4EFF', bio: 'Ceramic tableware and calm Sunday morning routines.' },
  };

  var DEFAULT_MAYA_PROFILE = Object.assign({}, PROFILES.u_maya, { followers: 12840 });

  var CREATE_KINDS = [
    { key: 'place', label: 'Place / Stay', emoji: '📍' },
    { key: 'product', label: 'Product', emoji: '🛍️' },
    { key: 'service', label: 'Experience', emoji: '✨' },
    { key: 'editorial', label: 'Editorial', emoji: '📝' },
  ];

  var DEMO_CREATE_MEDIA = [
    { id: 'courtyard', label: 'Courtyard morning', emoji: '🌿', tone: '#E7F6EF' },
    { id: 'linen', label: 'Linen detail', emoji: '🧥', tone: '#ECEAFF' },
    { id: 'coffee', label: 'Coffee pour', emoji: '☕', tone: '#FFF0EC' },
    { id: 'desk', label: 'Desk audio', emoji: '🎧', tone: '#EFEFF7' },
    { id: 'stoneware', label: 'Stoneware', emoji: '🏺', tone: '#F3ECFF' },
  ];

  var ACCOUNT_TYPE_OPTIONS = ['User', 'Creator', 'Business'];
  var PROFILE_ACCENT_OPTIONS = ['#3A2FD0', '#1E6B52', '#D84727', '#6B4EFF', '#14122B'];

  var PARTNERS = {
    pt_atelier_veda: {
      id: 'pt_atelier_veda',
      name: 'Atelier Veda',
      domain: 'atelierveda.example',
      tagline: 'Small-batch natural textiles & tailored outerwear',
      category: 'fashion',
      location: 'Jaipur & Mumbai',
      highlights: ['100% European flax linen', 'Zero-waste pattern cutting', '30-day studio exchanges'],
      ctaLabel: 'Browse Studio Collection (Demo)',
    },
    pt_kaveri_house: {
      id: 'pt_kaveri_house',
      name: 'Kaveri House Stays',
      domain: 'kaverihouse.example',
      tagline: 'Restored heritage courtyard stays & guided walks',
      category: 'travel',
      location: 'Coorg & Kochi',
      highlights: ['Solar-heated suites', 'Farm-to-table breakfast included', 'Flexible 48h reschedule'],
      ctaLabel: 'Check Availability (Demo)',
    },
    pt_solaris: {
      id: 'pt_solaris',
      name: 'Solaris Coffee Lab',
      domain: 'solarislab.example',
      tagline: 'Direct-trade micro-lot roasts & tasting flights',
      category: 'food',
      location: 'Indiranagar, Bengaluru',
      highlights: ['Roasted every Tuesday', 'Compostable valves', 'Weekend pour-over sessions'],
      ctaLabel: 'Reserve Tasting or Bag (Demo)',
    },
    pt_koto_audio: {
      id: 'pt_koto_audio',
      name: 'Koto Acoustics',
      domain: 'kotoacoustics.example',
      tagline: 'Modular desk audio & repairable headphones',
      category: 'technology',
      location: 'Osaka & Singapore',
      highlights: ['User-replaceable earpads & battery', 'USB-C lossless DAC', '3-year parts warranty'],
      ctaLabel: 'View Specs & Partner Page (Demo)',
    },
    pt_terra_clay: {
      id: 'pt_terra_clay',
      name: 'Terra & Kiln',
      domain: 'terrakiln.example',
      tagline: 'Hand-thrown stoneware & home scent workshops',
      category: 'lifestyle',
      location: 'Pondicherry',
      highlights: ['Lead-free mineral glazes', 'Dishwasher safe', 'Weekend studio classes'],
      ctaLabel: 'Explore Workshop & Pieces (Demo)',
    },
  };

  var EXPLORE_SUGGESTIONS = [
    'Heritage stay',
    'Coffee',
    'Linen',
    'Headphones',
    'Stoneware',
    'Maya Lin',
    'Atelier Veda',
    'Fashion',
    'Beauty',
    'Home Living',
  ];

  var PRODUCTS = {
    prod_courtyard_stay: {
      id: 'prod_courtyard_stay',
      title: '2-Night Heritage Courtyard Stay',
      subtitle: 'Private veranda suite with guided coffee estate walk',
      partner: 'Kaveri House Stays',
      domain: 'kaverihouse.example',
      price: '₹11,400 / 2 nights',
      category: 'travel',
      kind: 'Stay / Place',
      url: 'https://kaverihouse.example/courtyard-suite',
      disclosure: 'Affiliate disclosure: KURIVA partners with independent stays and may earn a referral fee on confirmed bookings.',
      highlights: ['Includes morning estate walk', 'High-speed fibre for remote work', 'Zero booking surcharge'],
    },
    prod_trench: {
      id: 'prod_trench',
      title: 'Washed Linen Trench Coat',
      subtitle: 'Unlined mid-weight flax coat for transitional weather',
      partner: 'Atelier Veda',
      domain: 'atelierveda.example',
      price: '₹4,850',
      category: 'fashion',
      kind: 'Product',
      url: 'https://atelierveda.example/linen-trench',
      disclosure: 'Affiliate disclosure: KURIVA may earn a transparent commission if you visit or purchase through this link—at zero extra cost.',
      highlights: ['Breathable 240gsm washed linen', 'Corozo nut buttons', 'Ethically stitched in small runs'],
    },
    prod_cupping_flight: {
      id: 'prod_cupping_flight',
      title: 'Single-Origin Pour-Over Flight & Bag',
      subtitle: 'Guided 45-min tasting for two + 250g whole-bean pack',
      partner: 'Solaris Coffee Lab',
      domain: 'solarislab.example',
      price: '₹1,250',
      category: 'food',
      kind: 'Experience',
      url: 'https://solarislab.example/cupping-flight',
      disclosure: 'Affiliate disclosure: Local partner experience—KURIVA receives a small mediation fee for reservations via this link.',
      highlights: ['3 seasonal estates compared', 'Barista brew-ratio card included', 'Weekend slots available'],
    },
    prod_koto_headphones: {
      id: 'prod_koto_headphones',
      title: 'Koto M1 Modular Studio Headphones',
      subtitle: 'Closed-back neutral monitors with replaceable parts',
      partner: 'Koto Acoustics',
      domain: 'kotoacoustics.example',
      price: '₹14,900',
      category: 'technology',
      kind: 'Product',
      url: 'https://kotoacoustics.example/m1-modular',
      disclosure: 'Affiliate disclosure: KURIVA may earn a commission on partner purchases. Creator reviews remain independent.',
      highlights: ['40mm beryllium-coated drivers', '38-hour battery + USB-C', 'Every component modular'],
    },
    prod_stoneware_set: {
      id: 'prod_stoneware_set',
      title: 'Hand-Thrown Matcha & Espresso Set',
      subtitle: 'Speckled clay cup pair with brass tasting spoon',
      partner: 'Terra & Kiln',
      domain: 'terrakiln.example',
      price: '₹2,150',
      category: 'lifestyle',
      kind: 'Product',
      url: 'https://terrakiln.example/stoneware-pair',
      disclosure: 'Affiliate disclosure: Supporting independent makers—KURIVA earns a small partner commission on referrals.',
      highlights: ['Kiln-fired at 1240°C', 'Heat-retaining thick rim', 'Gift-ready recycled box'],
    },
  };

  var INITIAL_POSTS = [
    {
      id: 'post_01',
      authorId: 'u_arjun',
      feedSource: 'following',
      kind: 'Curated Place / Stay',
      title: 'Why this restored courtyard in Coorg replaced my usual hotel list',
      caption: 'Three quiet mornings on the veranda listening to rain over the canopy, great Wi-Fi, and a guided estate walk included.',
      category: 'travel',
      location: 'Coorg',
      productId: 'prod_courtyard_stay',
      likes: 412,
      emoji: '🌿',
      timeAgo: '2h ago',
      comments: [
        { author: 'Maya Lin', text: 'Added this to my Monsoon Weekend list!' },
      ],
    },
    {
      id: 'post_02',
      authorId: 'u_maya',
      feedSource: 'suggested',
      kind: 'Curated Product',
      title: 'One outer layer for unpredictable monsoon commutes',
      caption: 'Tested the Washed Linen Trench from Atelier Veda for six weeks—packs flat in a carry-on and breathes on humid afternoons.',
      category: 'fashion',
      location: 'Mumbai',
      productId: 'prod_trench',
      likes: 329,
      emoji: '🧥',
      timeAgo: '4h ago',
      comments: [{ author: 'Claire Moreau', text: 'The drape on the unlined linen looks effortless.' }],
    },
    {
      id: 'post_03',
      authorId: 'u_solaris',
      feedSource: 'suggested',
      kind: 'Local Experience',
      title: 'Saturday Cupping Lab: tasting 3 washed Chikmagalur micro-lots',
      caption: 'Community notes from our weekend table—compare honey-process vs washed side-by-side in our 45-minute guided flight.',
      category: 'food',
      location: 'Bengaluru',
      productId: 'prod_cupping_flight',
      likes: 284,
      emoji: '☕',
      timeAgo: '6h ago',
      comments: [{ author: 'Kenji Sato', text: 'Booked the 11 AM slot for next Saturday!' }],
    },
    {
      id: 'post_04',
      authorId: 'u_kenji',
      feedSource: 'trending',
      kind: 'Curated Product',
      title: 'Why repairability won me over on the Koto M1 desk headphones',
      caption: 'Replacing earpads in 30 seconds without glue feels like how all everyday tech should be built.',
      category: 'technology',
      location: 'Online',
      productId: 'prod_koto_headphones',
      likes: 518,
      emoji: '🎧',
      timeAgo: '1d ago',
      comments: [],
    },
    {
      id: 'post_05',
      authorId: 'u_claire',
      feedSource: 'following',
      kind: 'Community Editorial',
      title: 'Community guide: 5 neighbourhood design bookstores worth a detour',
      caption: 'Pure community editorial—no shopping links, just independent print rooms with zines and reading tables.',
      category: 'lifestyle',
      location: 'New Delhi',
      productId: null,
      likes: 271,
      emoji: '📚',
      timeAgo: '2d ago',
      comments: [],
    },
  ];

  var REELS = [
    {
      id: 'reel_01',
      authorId: 'u_arjun',
      title: '60 seconds at Kaveri Courtyard, Coorg',
      caption: 'Morning mist on the veranda, estate trail walk, and why slow stays beat busy resorts.',
      category: 'travel',
      isSuggested: true,
      duration: '0:48',
      location: 'Coorg, Karnataka',
      productId: 'prod_courtyard_stay',
      likes: 842,
      comments: [{ author: 'Maya Lin', text: 'The morning mist over the estate looks unreal.', timeAgo: '1h' }],
      emoji: '🌿',
      backdrop: '#133C2E',
    },
    {
      id: 'reel_02',
      authorId: 'u_solaris',
      title: 'Pour-over bloom: washed vs honey process',
      caption: 'Side-by-side extraction at our Saturday Cupping Lab in Indiranagar.',
      category: 'food',
      isSuggested: true,
      duration: '0:36',
      location: 'Bengaluru',
      productId: 'prod_cupping_flight',
      likes: 615,
      comments: [{ author: 'Kenji Sato', text: 'Which roast had brighter citrus notes?', timeAgo: '2h' }],
      emoji: '☕',
      backdrop: '#3D201B',
    },
    {
      id: 'reel_03',
      authorId: 'u_kenji',
      title: '30-second earpad swap on Koto M1',
      caption: 'Zero glue, magnetic acoustic seal, and modular cables built to last years.',
      category: 'technology',
      isSuggested: false,
      duration: '0:29',
      location: 'Studio Desk',
      productId: 'prod_koto_headphones',
      likes: 1120,
      comments: [],
      emoji: '🎧',
      backdrop: '#14122B',
    },
    {
      id: 'reel_04',
      authorId: 'u_maya',
      title: 'Packing a 3-day carry-on with one linen trench',
      caption: 'How unlined 240gsm flax linen folds flat without creasing on coastal flights.',
      category: 'fashion',
      isSuggested: false,
      duration: '0:42',
      location: 'Mumbai',
      productId: 'prod_trench',
      likes: 530,
      comments: [],
      emoji: '🧥',
      backdrop: '#241E66',
    },
    {
      id: 'reel_05',
      authorId: 'u_claire',
      title: 'Hand-thrown stoneware ritual for slow mornings',
      caption: 'Inside Terra & Kiln’s Pondicherry studio—thick-rimmed clay cups that hold heat.',
      category: 'lifestyle',
      isSuggested: true,
      duration: '0:38',
      location: 'Pondicherry',
      productId: 'prod_stoneware_set',
      likes: 478,
      comments: [{ author: 'Arjun Nair', text: 'Love the speckled mineral glaze!', timeAgo: '4h' }],
      emoji: '🏺',
      backdrop: '#2D2159',
    },
  ];

  var INITIAL_MESSAGES = [
    {
      id: 'msg_01',
      participantId: 'u_arjun',
      lastMessage: 'East-facing veranda gets the best morning light!',
      timeAgo: '12m',
      unread: true,
      messages: [
        { sender: 'me', text: 'Hey Arjun, is the Wi-Fi at Kaveri House reliable for calls?', timeAgo: '20m' },
        { sender: 'them', text: 'Yes! Tested 90 Mbps fibre on the east-facing veranda.', timeAgo: '15m' },
        { sender: 'them', text: 'East-facing veranda gets the best morning light!', timeAgo: '12m' },
      ],
    },
    {
      id: 'msg_02',
      participantId: 'u_solaris',
      lastMessage: 'Saturday 11 AM cupping table has 2 seats left.',
      timeAgo: '2h',
      unread: false,
      messages: [
        { sender: 'them', text: 'Saturday 11 AM cupping table has 2 seats left.', timeAgo: '2h' },
      ],
    },
    {
      id: 'msg_03',
      participantId: 'u_kenji',
      lastMessage: 'I can share the EQ preset for the Koto M1 if you pick one up.',
      timeAgo: '1d',
      unread: false,
      messages: [
        { sender: 'them', text: 'I can share the EQ preset for the Koto M1 if you pick one up.', timeAgo: '1d' },
      ],
    },
  ];

  var STORIES = [
    {
      id: 'st_arjun',
      name: 'Arjun Nair',
      accountType: 'Creator',
      initials: 'AN',
      bg: '#1E6B52',
      slides: [
        {
          headline: '6:30 AM Mist in Coorg',
          caption: 'East-facing heritage veranda before the estate walk begins.',
          emoji: '🌿',
          backdrop: '#133C2E',
          category: 'travel',
          productId: 'prod_courtyard_stay',
        },
        {
          headline: 'Carry-on packing rule',
          caption: 'One breathable outer layer + two linen shirts for 4-day coastal trips.',
          emoji: '🎒',
          backdrop: '#1E1B3D',
          category: 'travel',
        },
      ],
    },
    {
      id: 'st_atelier',
      name: 'Atelier Veda',
      accountType: 'Brand',
      initials: 'AV',
      bg: '#3A2FD0',
      slides: [
        {
          headline: 'Inside our Jaipur dye house',
          caption: 'Small-batch European flax washed with botanical softeners.',
          emoji: '🧵',
          backdrop: '#241E66',
          category: 'fashion',
          productId: 'prod_trench',
        },
      ],
    },
    {
      id: 'st_solaris',
      name: 'Solaris Lab',
      accountType: 'Business',
      initials: 'SR',
      bg: '#D84727',
      slides: [
        {
          headline: 'Tuesday Roast Drop',
          caption: 'Chikmagalur honey-process lot just came off the drum roaster.',
          emoji: '☕',
          backdrop: '#3D201B',
          category: 'food',
          productId: 'prod_cupping_flight',
        },
        {
          headline: 'Weekend Cupping Table',
          caption: '45-minute guided tasting flight for 2 — walk-in or reserve.',
          emoji: '🫖',
          backdrop: '#2C1814',
          category: 'food',
          productId: 'prod_cupping_flight',
        },
      ],
    },
    {
      id: 'st_kenji',
      name: 'Kenji Sato',
      accountType: 'Creator',
      initials: 'KS',
      bg: '#14122B',
      slides: [
        {
          headline: 'Modular audio teardown',
          caption: 'Why replaceable earpads & batteries matter more than ANC hype.',
          emoji: '🎧',
          backdrop: '#14122B',
          category: 'technology',
          productId: 'prod_koto_headphones',
        },
      ],
    },
    {
      id: 'st_terra',
      name: 'Terra & Kiln',
      accountType: 'Brand',
      initials: 'TK',
      bg: '#6B4EFF',
      slides: [
        {
          headline: 'Kiln unloading day',
          caption: 'Speckled stoneware matcha & espresso cups fired at 1240°C.',
          emoji: '🏺',
          backdrop: '#2D2159',
          category: 'lifestyle',
          productId: 'prod_stoneware_set',
        },
      ],
    },
  ];

  var COLLECTIONS_STORAGE_KEY = 'kuriva.saved.collections.v1';
  var PROFILE_STORAGE_KEY = 'kuriva.profile.v1';
  var CATEGORY_MAP = {};
  CATEGORIES.forEach(function (category) {
    CATEGORY_MAP[category.slug] = category;
  });

  var DEFAULT_COLLECTIONS = [
    {
      id: 'col_travel_ideas',
      name: 'Travel Ideas',
      description: 'Slow stays, courtyard mornings and routes worth planning',
      items: ['prod_courtyard_stay', 'reel_01', 'post_01'],
    },
    {
      id: 'col_fashion_inspiration',
      name: 'Fashion Inspiration',
      description: 'Natural textiles, independent labels and carry-on outfits',
      items: ['prod_trench', 'reel_04', 'post_02'],
    },
    {
      id: 'col_places_to_visit',
      name: 'Places to Visit',
      description: 'Stays, studios and neighbourhood spots saved for later',
      items: ['prod_courtyard_stay', 'post_01'],
    },
    {
      id: 'col_technology_picks',
      name: 'Technology Picks',
      description: 'Repairable desk gear and audio worth the investment',
      items: ['prod_koto_headphones', 'reel_03', 'post_04'],
    },
  ];

  function cloneDefaultCollections() {
    return DEFAULT_COLLECTIONS.map(function (col) {
      return {
        id: col.id,
        name: col.name,
        description: col.description,
        items: col.items.slice(),
      };
    });
  }

  function isValidStoredCollections(value) {
    return (
      Array.isArray(value) &&
      value.every(function (col) {
        return (
          col &&
          typeof col.id === 'string' &&
          typeof col.name === 'string' &&
          Array.isArray(col.items)
        );
      })
    );
  }

  function loadCollections() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var raw = window.localStorage.getItem(COLLECTIONS_STORAGE_KEY);
        if (!raw) return cloneDefaultCollections();
        var parsed = JSON.parse(raw);
        if (isValidStoredCollections(parsed)) {
          return parsed.map(function (col) {
            return {
              id: col.id,
              name: col.name,
              description:
                typeof col.description === 'string'
                  ? col.description
                  : 'Your curated KURIVA list',
              items: col.items.filter(function (itemId) {
                return typeof itemId === 'string';
              }),
            };
          });
        }
      }
    } catch (err) {
      /* localStorage is optional in the prototype */
    }
    return cloneDefaultCollections();
  }

  function persistCollections() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(COLLECTIONS_STORAGE_KEY, JSON.stringify(state.collections));
      }
    } catch (err) {
      /* ignore storage quota / privacy-mode errors */
    }
  }

  function profileInitials(name) {
    var parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (!parts.length) return 'KV';
    return parts
      .slice(0, 2)
      .map(function (part) {
        return part.charAt(0);
      })
      .join('')
      .toUpperCase();
  }

  function cloneDefaultProfile() {
    return Object.assign({}, DEFAULT_MAYA_PROFILE);
  }

  function loadProfile() {
    var fallback = cloneDefaultProfile();
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        var raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
        if (!raw) return fallback;
        var parsed = JSON.parse(raw);
        if (
          !parsed ||
          typeof parsed.name !== 'string' ||
          typeof parsed.username !== 'string' ||
          typeof parsed.bio !== 'string'
        ) {
          return fallback;
        }
        var accountType = ACCOUNT_TYPE_OPTIONS.indexOf(parsed.accountType) !== -1
          ? parsed.accountType
          : fallback.accountType;
        var name = parsed.name.trim() || fallback.name;
        return Object.assign({}, fallback, {
          name: name,
          username: parsed.username.replace(/^@/, '').trim() || fallback.username,
          bio: parsed.bio.trim() || fallback.bio,
          accountType: accountType,
          bg: PROFILE_ACCENT_OPTIONS.indexOf(parsed.bg) !== -1 ? parsed.bg : fallback.bg,
          initials: profileInitials(name),
        });
      }
    } catch (err) {
      /* localStorage is optional in the prototype */
    }
    return fallback;
  }

  function persistProfile() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(PROFILES.u_maya));
      }
    } catch (err) {
      /* ignore storage quota / privacy-mode errors */
    }
  }

  function defaultCreateDraft() {
    return {
      mediaId: null,
      uploaded: false,
      title: '',
      caption: '',
      category: 'lifestyle',
      kind: 'place',
      location: '',
      partnerName: '',
      partnerDetail: '',
      partnerLink: '',
      error: '',
    };
  }

  var state = {
    dark: false,
    route: 'home',
    history: [],
    feedFilter: 'all',
    boostedCategory: null,
    hiddenPosts: {},
    seenStories: {},
    storyViewer: null,
    sharedPostId: null,
    toast: null,
    searchQuery: '',
    posts: INITIAL_POSTS.map(function (p) { return Object.assign({}, p); }),
    liked: { post_01: true },
    reels: REELS.map(function (r) { return Object.assign({}, r); }),
    likedReels: { reel_01: true },
    sharedReelId: null,
    reelScrollTop: 0,
    messages: INITIAL_MESSAGES.map(function (m) {
      return Object.assign({}, m, { messages: m.messages.slice() });
    }),
    activeThreadId: null,
    threadSearch: '',
    profileTab: 'posts',
    editProfileDraft: null,
    createDraft: defaultCreateDraft(),
    collections: loadCollections(),
    modal: null,
    reportReason: 'Missing or unclear affiliate disclosure',
    reportRef: null,
  };

  PROFILES.u_maya = loadProfile();

  var viewport = document.getElementById('app-viewport');
  var modalRoot = document.getElementById('modal-root');
  var phoneFrame = document.getElementById('phone-frame');

  document.getElementById('top-logo').innerHTML = LOGO_SVG;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function navigate(nextRoute, pushHistory) {
    if (pushHistory !== false && state.route !== nextRoute) {
      state.history.push(state.route);
    }
    state.route = nextRoute;
    render();
  }

  function goBack() {
    state.route = state.history.pop() || 'home';
    render();
  }

  function isSaved(itemId) {
    return state.collections.some(function (col) {
      return col.items.indexOf(itemId) !== -1;
    });
  }

  function getUniqueSavedItemIds() {
    var seen = {};
    var ids = [];
    state.collections.forEach(function (col) {
      col.items.forEach(function (itemId) {
        if (!seen[itemId]) {
          seen[itemId] = true;
          ids.push(itemId);
        }
      });
    });
    return ids;
  }

  function resolveSavedItem(itemId) {
    var product = PRODUCTS[itemId];
    if (product) {
      var isPlace = /stay|place/i.test(product.kind);
      var isExperience = /experience/i.test(product.kind);
      var type = isPlace ? 'place' : isExperience ? 'experience' : 'product';
      var typeLabel = isPlace ? 'Place / Stay' : isExperience ? 'Experience' : 'Product';
      var emoji = isPlace ? '📍' : isExperience ? '✨' : '🛍️';
      var category = CATEGORY_MAP[product.category];
      return {
        id: product.id,
        type: type,
        typeLabel: typeLabel,
        title: product.title,
        subtitle: product.partner,
        meta: product.price,
        category: product.category,
        categoryLabel: category ? category.label : product.category,
        emoji: emoji,
        route: 'product:' + product.id,
      };
    }
    var post = state.posts.find(function (item) {
      return item.id === itemId;
    });
    if (post) {
      var postAuthor = PROFILES[post.authorId];
      var postCategory = CATEGORY_MAP[post.category];
      return {
        id: post.id,
        type: 'post',
        typeLabel: 'Post',
        title: post.title,
        subtitle: postAuthor ? postAuthor.name : 'KURIVA community',
        meta: post.timeAgo || 'Discovery',
        category: post.category,
        categoryLabel: postCategory ? postCategory.label : post.category,
        emoji: post.emoji || '✦',
        route: 'post:' + post.id,
      };
    }
    var reel = state.reels.find(function (item) {
      return item.id === itemId;
    });
    if (reel) {
      var reelAuthor = PROFILES[reel.authorId];
      var reelCategory = CATEGORY_MAP[reel.category];
      return {
        id: reel.id,
        type: 'reel',
        typeLabel: 'Reel',
        title: reel.title,
        subtitle: reelAuthor ? reelAuthor.name : 'KURIVA creator',
        meta: reel.duration || 'Reel',
        category: reel.category,
        categoryLabel: reelCategory ? reelCategory.label : reel.category,
        emoji: reel.emoji || '▶',
        route: 'reels',
      };
    }
    return null;
  }

  function resolveCollectionItems(collection) {
    return collection.items
      .map(function (itemId) {
        return resolveSavedItem(itemId);
      })
      .filter(Boolean);
  }

  function getCollectionEmoji(name) {
    var rules = [
      [/travel|trip|escape|monsoon|weekend/i, '🧭'],
      [/fashion|style|outfit|wardrobe|capsule|inspiration/i, '👗'],
      [/place|visit|stay|home/i, '📍'],
      [/tech|desk|studio|audio|gadget|pick/i, '🎧'],
      [/food|coffee|eat|cafe|kitchen/i, '☕'],
    ];
    for (var i = 0; i < rules.length; i += 1) {
      if (rules[i][0].test(name)) return rules[i][1];
    }
    return '📁';
  }

  function formatSavedCount(count) {
    return count + (count === 1 ? ' item' : ' items');
  }

  function findCollection(collectionId) {
    return state.collections.find(function (col) {
      return col.id === collectionId;
    });
  }

  function toggleItemInCollection(itemId, collectionId) {
    var col = findCollection(collectionId);
    if (!col) return;
    var idx = col.items.indexOf(itemId);
    if (idx === -1) col.items.push(itemId);
    else col.items.splice(idx, 1);
    persistCollections();
  }

  function createCollection(name, addItemId) {
    var trimmed = String(name || '').trim();
    if (!trimmed) return null;
    var next = {
      id: 'col_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      name: trimmed,
      description: 'Your curated KURIVA list',
      items: addItemId ? [addItemId] : [],
    };
    state.collections.unshift(next);
    persistCollections();
    return next;
  }

  function renameCollection(collectionId, name) {
    var trimmed = String(name || '').trim();
    var col = findCollection(collectionId);
    if (!col || !trimmed) return false;
    col.name = trimmed;
    persistCollections();
    return true;
  }

  function unsaveItem(itemId) {
    state.collections.forEach(function (col) {
      col.items = col.items.filter(function (id) {
        return id !== itemId;
      });
    });
    persistCollections();
  }

  function renderSavedToast() {
    return state.toast ? '<div class="toast-pill">' + esc(state.toast) + '</div>' : '';
  }

  function renderTabs(activeTab) {
    var tabs = [
      { id: 'home', icon: '⌂', label: 'Home' },
      { id: 'reels', icon: '▶', label: 'Reels' },
      { id: 'explore', icon: '⌕', label: 'Explore' },
      { id: 'saved', icon: '★', label: 'Saved' },
      { id: 'profile', icon: '☺', label: 'Profile' },
    ];
    return (
      '<nav class="tabbar" aria-label="Primary navigation">' +
      tabs
        .map(function (t) {
          return (
            '<button class="tab-btn' +
            (activeTab === t.id ? ' is-active' : '') +
            '" data-nav="' +
            t.id +
            '" type="button"><span>' +
            t.icon +
            '</span><span>' +
            t.label +
            '</span></button>'
          );
        })
        .join('') +
      '</nav>'
    );
  }

  function renderPostCard(post) {
    var author = PROFILES[post.authorId];
    var prod = post.productId ? PRODUCTS[post.productId] : null;
    var liked = !!state.liked[post.id];
    var saved = isSaved(post.id);
    var sourceLabel =
      post.feedSource === 'suggested'
        ? 'Suggested for you'
        : post.feedSource === 'trending'
          ? 'Trending discovery'
          : null;

    return (
      '<article class="card">' +
      (sourceLabel
        ? '<div class="post-head"><span style="font-size:11px;font-weight:700;color:var(--text-indigo)">' +
          sourceLabel +
          '</span><span class="cat-tag">' +
          esc(post.category) +
          '</span></div>'
        : '') +
      '<div class="post-head">' +
      '<button class="author-btn" data-nav="profile:' +
      esc(author.username) +
      '" type="button">' +
      '<span class="avatar" style="background:' +
      author.bg +
      '">' +
      esc(author.initials) +
      '</span>' +
      '<span><div class="author-name">' +
      esc(author.name) +
      '</div><div class="author-meta">' +
      esc(author.role) +
      ' · ' +
      esc(post.location || 'Community') +
      '</div></span>' +
      '</button>' +
      '<div style="display:flex;align-items:center;gap:4px">' +
      (!sourceLabel ? '<span class="cat-tag">' + esc(post.category) + '</span>' : '') +
      '<button class="act-btn" data-open-options="' +
      esc(post.id) +
      '" type="button" aria-label="Post options" style="padding:4px 6px;font-weight:700">•••</button>' +
      '</div>' +
      '</div>' +
      '<div class="hero-tile" data-nav="post:' +
      esc(post.id) +
      '"><span class="hero-emoji">' +
      post.emoji +
      '</span><span class="hero-kind">' +
      esc(post.kind) +
      '</span></div>' +
      '<h3 class="post-title" data-nav="post:' +
      esc(post.id) +
      '">' +
      esc(post.title) +
      '</h3>' +
      '<p class="post-caption">' +
      esc(post.caption) +
      '</p>' +
      (post.partnerName || post.partnerDetail || post.partnerLink
        ? '<div class="post-partner-box">' +
          (post.partnerName
            ? '<span class="post-partner-title">' + esc(post.partnerName) + '</span>'
            : '') +
          (post.partnerDetail
            ? '<span class="post-partner-meta">' + esc(post.partnerDetail) + '</span>'
            : '') +
          (post.partnerLink
            ? '<span class="post-partner-link">↗ Demo partner link: ' +
              esc(post.partnerLink) +
              '</span>'
            : '') +
          '</div>'
        : '') +
      (prod
        ? '<button class="product-chip" data-nav="product:' +
          esc(prod.id) +
          '" type="button">' +
          '<div class="product-chip-top"><span>' +
          esc(prod.kind) +
          ' · Demo partner</span><span>' +
          esc(prod.price) +
          '</span></div>' +
          '<div class="product-chip-title">' +
          esc(prod.title) +
          '</div>' +
          '<div class="product-chip-sub">' +
          esc(prod.partner) +
          ' · View details &amp; disclosure →</div>' +
          '</button>'
        : '') +
      '<div class="post-actions">' +
      '<button class="act-btn' +
      (liked ? ' is-liked' : '') +
      '" data-like="' +
      esc(post.id) +
      '" type="button">' +
      (liked ? '♥ ' : '♡ ') +
      post.likes +
      '</button>' +
      '<button class="act-btn" data-nav="post:' +
      esc(post.id) +
      '" type="button">💬 ' +
      post.comments.length +
      '</button>' +
      '<button class="act-btn" data-share-post="' +
      esc(post.id) +
      '" type="button" style="' +
      (state.sharedPostId === post.id ? 'color:var(--text-success)' : '') +
      '">' +
      (state.sharedPostId === post.id ? '✓ Copied' : '↗ Share') +
      '</button>' +
      '<button class="act-btn' +
      (saved ? ' is-saved' : '') +
      '" data-open-save="' +
      esc(post.id) +
      '" type="button" style="margin-left:auto" aria-label="' +
      (saved ? 'Manage collections for ' : 'Save ') +
      esc(post.title) +
      '">' +
      (saved ? '★ Saved' : '☆ Save') +
      '</button>' +
      '</div>' +
      '</article>'
    );
  }

  function matchesQuery(query, parts) {
    var terms = String(query || '')
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (!terms.length) return false;
    var haystack = parts.filter(Boolean).join(' ').toLowerCase();
    return terms.every(function (term) {
      return haystack.indexOf(term) !== -1;
    });
  }

  function renderProductChip(p) {
    var saved = isSaved(p.id);
    return (
      '<div class="offer-row">' +
      '<button class="product-chip" data-nav="product:' +
      esc(p.id) +
      '" type="button" style="flex:1;min-width:0"><div class="product-chip-top"><span>' +
      esc(p.kind) +
      '</span><span>' +
      esc(p.price) +
      '</span></div><div class="product-chip-title">' +
      esc(p.title) +
      '</div><div class="product-chip-sub">' +
      esc(p.partner) +
      ' · View details &amp; disclosure →</div></button>' +
      '<button class="row-save-btn' +
      (saved ? ' is-saved' : '') +
      '" data-open-save="' +
      esc(p.id) +
      '" type="button" aria-label="' +
      (saved ? 'Manage collections for ' : 'Save ') +
      esc(p.title) +
      '">' +
      (saved ? '★' : '☆') +
      '</button></div>'
    );
  }

  function getBrandInitials(name) {
    return (
      String(name || '')
        .split(/\s+/)
        .filter(function (word) {
          return word !== '&' && word.toLowerCase() !== 'and';
        })
        .slice(0, 2)
        .map(function (word) {
          return word.charAt(0);
        })
        .join('')
        .toUpperCase() || 'KV'
    );
  }

  function renderCreatorCard(p, rail) {
    return (
      '<button class="explore-card' +
      (rail ? ' is-rail' : '') +
      '" data-nav="profile:' +
      esc(p.username) +
      '" type="button">' +
      '<div class="explore-card-top">' +
      '<span class="avatar" style="background:' +
      p.bg +
      '">' +
      esc(p.initials) +
      '</span>' +
      '<span style="min-width:0"><div class="explore-card-name">' +
      esc(p.name) +
      '</div><div class="explore-card-role">' +
      esc(p.role) +
      '</div></span></div>' +
      '<span class="explore-tag is-creator">Creator</span>' +
      '<p class="explore-card-copy">' +
      esc(p.bio) +
      '</p>' +
      '<div class="explore-card-footer"><span class="explore-card-meta">@' +
      esc(p.username) +
      '</span><span class="explore-card-cta">View →</span></div>' +
      '</button>'
    );
  }

  function renderBrandCard(pt, rail) {
    return (
      '<button class="explore-card' +
      (rail ? ' is-rail' : '') +
      '" data-nav="partner:' +
      esc(pt.id) +
      '" type="button">' +
      '<div class="explore-card-top">' +
      '<span class="avatar" style="background:#14122B;border:1px solid var(--border-strong)">' +
      esc(getBrandInitials(pt.name)) +
      '</span>' +
      '<span style="min-width:0"><div class="explore-card-name">' +
      esc(pt.name) +
      '</div><div class="explore-card-role" style="color:var(--text-success)">✓ Demo business · ' +
      esc(pt.category) +
      '</div></span></div>' +
      '<span class="explore-tag is-brand">Brand / Business</span>' +
      '<p class="explore-card-copy">' +
      esc(pt.tagline) +
      '</p>' +
      '<div class="explore-card-footer"><span class="explore-card-meta">' +
      esc(pt.location) +
      '</span><span class="explore-card-cta">View →</span></div>' +
      '</button>'
    );
  }

  function renderDiscoveryRow(post, highlightLabel) {
    var author = PROFILES[post.authorId];
    var saved = isSaved(post.id);
    return (
      '<div class="discovery-row-wrap">' +
      '<button class="explore-discovery-row" data-nav="post:' +
      esc(post.id) +
      '" type="button">' +
      '<span class="explore-discovery-emoji">' +
      post.emoji +
      '</span>' +
      '<span class="explore-discovery-body">' +
      '<span class="explore-discovery-top"><span class="explore-discovery-tags">' +
      (highlightLabel
        ? '<span class="explore-discovery-highlight">' + esc(highlightLabel) + '</span>'
        : '') +
      '<span class="cat-tag">' +
      esc(post.category) +
      '</span></span><span class="explore-discovery-time">' +
      esc(post.timeAgo || 'Recently added') +
      '</span></span>' +
      '<span class="explore-discovery-title">' +
      esc(post.title) +
      '</span>' +
      '<span class="explore-discovery-meta">' +
      esc(author ? author.name : 'KURIVA community') +
      ' · ♥ ' +
      post.likes +
      ' · Open discovery →</span>' +
      '</span></button>' +
      '<button class="row-save-btn' +
      (saved ? ' is-saved' : '') +
      '" data-open-save="' +
      esc(post.id) +
      '" type="button" aria-label="' +
      (saved ? 'Manage collections for ' : 'Save ') +
      esc(post.title) +
      '">' +
      (saved ? '★' : '☆') +
      '</button></div>'
    );
  }

  function renderExploreSectionHead(title, helper) {
    return (
      '<div class="explore-section-head"><h3>' +
      esc(title) +
      '</h3>' +
      (helper ? '<p>' + esc(helper) + '</p>' : '') +
      '</div>'
    );
  }

  function getExploreResults(query) {
    var categoryResults = CATEGORIES.filter(function (c) {
      return matchesQuery(query, [c.label, c.slug, c.desc, (c.subtopics || []).join(' ')]);
    });
    var offerResults = Object.keys(PRODUCTS)
      .map(function (k) {
        return PRODUCTS[k];
      })
      .filter(function (p) {
        return matchesQuery(query, [
          p.title,
          p.subtitle,
          p.partner,
          p.domain,
          p.category,
          p.kind,
          p.url,
          (p.highlights || []).join(' '),
        ]);
      });
    var creatorResults = Object.keys(PROFILES)
      .map(function (k) {
        return PROFILES[k];
      })
      .filter(function (p) {
        return matchesQuery(query, [p.name, p.username, p.role, p.bio]);
      });
    var brandResults = Object.keys(PARTNERS)
      .map(function (k) {
        return PARTNERS[k];
      })
      .filter(function (pt) {
        return matchesQuery(query, [
          pt.name,
          pt.domain,
          pt.tagline,
          pt.category,
          pt.location,
          (pt.highlights || []).join(' '),
        ]);
      });
    var discoveryResults = state.posts.filter(function (post) {
      var author = PROFILES[post.authorId];
      return matchesQuery(query, [
        post.title,
        post.caption,
        post.category,
        post.location,
        post.kind,
        author && author.name,
        author && author.username,
      ]);
    });
    return {
      categories: categoryResults,
      offers: offerResults,
      creators: creatorResults,
      brands: brandResults,
      discoveries: discoveryResults,
    };
  }

  function getSavedItemNote(itemId) {
    var memberships = state.collections.filter(function (col) {
      return col.items.indexOf(itemId) !== -1;
    });
    if (memberships.length === 1) return 'In ' + memberships[0].name;
    return 'In ' + memberships.length + ' collections';
  }

  function renderSavedItemCard(item, actions, note) {
    return (
      '<div class="saved-item-card">' +
      '<button class="saved-item-main" data-nav="' +
      esc(item.route) +
      '" type="button" aria-label="Open ' +
      esc(item.typeLabel) +
      ': ' +
      esc(item.title) +
      '"><span class="saved-emoji-wrap">' +
      esc(item.emoji) +
      '</span><span class="saved-item-body"><span class="saved-item-top"><span class="saved-type-pill">' +
      esc(item.typeLabel) +
      '</span><span class="saved-item-cat">' +
      esc(item.categoryLabel) +
      '</span></span><span class="saved-item-title">' +
      esc(item.title) +
      '</span><span class="saved-item-meta">' +
      esc(item.subtitle) +
      ' · ' +
      esc(item.meta) +
      '</span>' +
      (note ? '<span class="saved-item-note">' + esc(note) + '</span>' : '') +
      '</span><span class="saved-arrow">→</span></button>' +
      (actions && actions.length
        ? '<div class="saved-card-actions">' +
          actions
            .map(function (action) {
              return (
                '<button class="saved-action-btn' +
                (action.tone ? ' is-' + action.tone : '') +
                '" ' +
                action.attrs +
                ' type="button">' +
                esc(action.label) +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        : '') +
      '</div>'
    );
  }

  function getCreateMedia(draft) {
    if (draft.uploaded) {
      return { id: 'upload', label: 'Uploaded demo visual', emoji: '🖼️', tone: '#E4E3F0' };
    }
    return (
      DEMO_CREATE_MEDIA.find(function (item) {
        return item.id === draft.mediaId;
      }) || null
    );
  }

  function getCreateKind(kindKey) {
    return (
      CREATE_KINDS.find(function (item) {
        return item.key === kindKey;
      }) || CREATE_KINDS[0]
    );
  }

  function getPartnerFieldLabels(kind) {
    if (kind === 'product') {
      return {
        name: 'Product name',
        namePlaceholder: 'e.g., Hand-thrown stoneware cup',
        detail: 'Price or key product detail',
        detailPlaceholder: 'e.g., ₹2,150 · small-batch',
      };
    }
    if (kind === 'place') {
      return {
        name: 'Place / stay name',
        namePlaceholder: 'e.g., Kaveri Courtyard Stay',
        detail: 'Price, address or key stay detail',
        detailPlaceholder: 'e.g., ₹11,400 / 2 nights',
      };
    }
    if (kind === 'service') {
      return {
        name: 'Experience / business name',
        namePlaceholder: 'e.g., Solaris Coffee Lab',
        detail: 'Price, location or key detail',
        detailPlaceholder: 'e.g., ₹850 / session',
      };
    }
    return {
      name: 'Partner or reference (optional)',
      namePlaceholder: 'e.g., Atelier Veda',
      detail: 'Context or detail (optional)',
      detailPlaceholder: 'e.g., Studio visit notes',
    };
  }

  function renderCreatePreview(draft) {
    var media = getCreateMedia(draft);
    var kind = getCreateKind(draft.kind);
    var category = CATEGORY_MAP[draft.category];
    var title = draft.title.trim();
    var caption = draft.caption.trim();
    var partnerName = draft.partnerName.trim();
    var partnerDetail = draft.partnerDetail.trim();
    var partnerLink = draft.partnerLink.trim();
    var location = draft.location.trim();
    var hasInfo = partnerName || partnerDetail || partnerLink || location;

    return (
      '<div class="create-preview-card">' +
      '<div class="create-preview-media" style="background:' +
      (media ? media.tone : 'var(--bg-muted)') +
      '"><span class="create-preview-emoji">' +
      (media ? media.emoji : '🖼️') +
      '</span><span class="create-preview-media-label">' +
      esc(media ? media.label : 'Choose or upload media') +
      '</span></div>' +
      '<div class="create-preview-body">' +
      '<div class="create-preview-tags"><span class="create-preview-tag">' +
      esc(category ? category.label : draft.category) +
      '</span><span class="create-preview-tag is-kind">' +
      esc(kind.label) +
      '</span></div>' +
      '<div class="create-preview-title' +
      (title ? '' : ' is-placeholder') +
      '">' +
      esc(title || 'Your discovery title') +
      '</div>' +
      '<div class="create-preview-caption' +
      (caption ? '' : ' is-placeholder') +
      '">' +
      esc(caption || 'Your description will appear here.') +
      '</div>' +
      (hasInfo
        ? '<div class="create-preview-info">' +
          (partnerName
            ? '<span class="create-preview-info-title">' + esc(partnerName) + '</span>'
            : '') +
          (partnerDetail || location
            ? '<span class="create-preview-info-meta">' +
              esc(
                [partnerDetail, location]
                  .filter(Boolean)
                  .join(' · '),
              ) +
              '</span>'
            : '') +
          (partnerLink
            ? '<span class="create-preview-link">↗ Demo partner link: ' +
              esc(partnerLink) +
              '</span>'
            : '') +
          '</div>'
        : '') +
      '<span class="create-preview-author">Posted by you · Demo preview</span>' +
      '</div></div>'
    );
  }

  function render() {
    phoneFrame.classList.toggle('is-dark', state.dark);
    var themeBtn = document.getElementById('btn-theme');
    themeBtn.textContent = state.dark ? '☀ Light mode' : '☾ Dark mode';

    state.history = state.history || [];
    var route = state.route;
    var html = '';

    if (route === 'home' || route === 'feed') {
      var unreadCount = state.messages.filter(function (m) { return m.unread; }).length;
      var list = state.posts.filter(function (p) {
        return !state.hiddenPosts[p.id] && (state.feedFilter === 'all' || p.category === state.feedFilter);
      });
      if (state.boostedCategory) {
        list.sort(function (a, b) {
          if (a.category === state.boostedCategory && b.category !== state.boostedCategory) return -1;
          if (b.category === state.boostedCategory && a.category !== state.boostedCategory) return 1;
          return 0;
        });
      }
      var storiesHtml =
        '<div class="stories-bar">' +
        '<p class="stories-meta">Stories · Demo creators &amp; partners</p>' +
        '<div class="stories-scroll">' +
        STORIES.map(function (st, idx) {
          var seen = !!state.seenStories[st.id];
          return (
            '<button class="story-item" data-open-story="' +
            idx +
            '" type="button">' +
            '<span class="story-ring' +
            (seen ? ' is-seen' : '') +
            '"><span class="story-avatar" style="background:' +
            st.bg +
            '">' +
            esc(st.initials) +
            '</span></span>' +
            '<span class="story-name">' +
            esc(st.name) +
            '</span><span class="story-type">' +
            esc(st.accountType) +
            '</span></button>'
          );
        }).join('') +
        '</div></div>';

      html =
        '<div class="app-header"><div style="width:96px;color:var(--text-primary)">' +
        LOGO_SVG +
        '</div><div class="header-actions">' +
        '<button class="hdr-icon-btn is-create" data-nav="create" type="button" title="Create discovery" aria-label="Create discovery">＋</button>' +
        '<button class="hdr-icon-btn" data-nav="messages" type="button" title="Messages" aria-label="Messages">✉' +
        (unreadCount > 0 ? '<span class="unread-dot"></span>' : '') +
        '</button></div></div>' +
        storiesHtml +
        '<div class="filter-strip">' +
        '<button class="pill-btn' +
        (state.feedFilter === 'all' ? ' is-active' : '') +
        '" data-filter="all" type="button">All</button>' +
        CATEGORIES.map(function (c) {
          return (
            '<button class="pill-btn' +
            (state.feedFilter === c.slug ? ' is-active' : '') +
            '" data-filter="' +
            c.slug +
            '" type="button">' +
            c.label +
            '</button>'
          );
        }).join('') +
        '</div>' +
        '<div class="app-scroll">' +
        (state.boostedCategory
          ? '<div class="post-head" style="background:var(--bg-indigo-soft);padding:8px 12px;border-radius:10px"><span style="font-size:12px;font-weight:700;color:var(--text-indigo);text-transform:capitalize">Showing more ' +
            esc(state.boostedCategory) +
            ' first</span><button class="act-btn" id="btn-clear-boost" type="button" style="color:var(--text-indigo)">Reset</button></div>'
          : '') +
        (state.toast ? '<div class="toast-pill">' + esc(state.toast) + '</div>' : '') +
        list.map(renderPostCard).join('') +
        '</div>' +
        renderTabs('home');
    } else if (route === 'reels') {
      html =
        '<div class="reels-snap">' +
        state.reels
          .map(function (reel) {
            var author = PROFILES[reel.authorId];
            var prod = reel.productId ? PRODUCTS[reel.productId] : null;
            var liked = !!state.likedReels[reel.id];
            var saved = isSaved(reel.id);
            return (
              '<article class="reel-slide" style="background:' +
              reel.backdrop +
              '">' +
              '<div class="post-head">' +
              '<button class="back-btn" data-nav="home" type="button" style="background:rgba(20,18,43,0.55);color:#FFF;border:1px solid rgba(255,255,255,0.22)">← Home</button>' +
              '<div style="display:flex;gap:6px;align-items:center">' +
              (reel.isSuggested
                ? '<span class="cat-tag" style="background:#FF6B4A;color:#FFF">Suggested for you</span>'
                : '') +
              '<span class="cat-tag" style="background:rgba(255,255,255,0.18);color:#FFF">' +
              esc(reel.category) +
              '</span></div></div>' +
              '<div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:6px">' +
              '<div style="font-size:62px">' +
              reel.emoji +
              '</div><span class="cat-tag" style="background:rgba(0,0,0,0.35);color:#FFF">▶ ' +
              esc(reel.duration) +
              ' · Demo Discovery Reel</span><div style="font-size:12px;opacity:0.85">' +
              esc(reel.location) +
              '</div></div>' +
              '<div style="display:flex;flex-direction:column;gap:10px">' +
              '<div style="display:flex;align-items:flex-end;gap:10px">' +
              '<div style="flex:1">' +
              '<button class="author-btn" data-nav="profile:' +
              esc(author.username) +
              '" type="button" style="margin-bottom:6px"><span class="avatar" style="background:' +
              author.bg +
              ';width:30px;height:30px;font-size:11px">' +
              author.initials +
              '</span><span><div style="font-size:13px;font-weight:700;color:#FFF">' +
              esc(author.name) +
              ' ✓</div><div style="font-size:11px;opacity:0.78;color:#FFF">@' +
              esc(author.username) +
              ' · ' +
              esc(author.role) +
              '</div></span></button>' +
              '<h3 style="margin:0 0 4px;font-size:16px">' +
              esc(reel.title) +
              '</h3><p style="margin:0;font-size:12px;opacity:0.86;line-height:1.4">' +
              esc(reel.caption) +
              '</p></div>' +
              '<div class="reel-rail">' +
              '<button class="reel-rail-btn" data-like-reel="' +
              reel.id +
              '" type="button"><span style="color:' +
              (liked ? '#FF6B4A' : '#FFF') +
              '">' +
              (liked ? '♥' : '♡') +
              '</span><span>' +
              reel.likes +
              '</span></button>' +
              '<button class="reel-rail-btn" data-open-reel-comments="' +
              reel.id +
              '" type="button"><span>💬</span><span>' +
              reel.comments.length +
              '</span></button>' +
              '<button class="reel-rail-btn" data-open-save="' +
              reel.id +
              '" type="button" aria-label="' +
              (saved ? 'Manage collections for ' : 'Save ') +
              esc(reel.title) +
              '"><span style="color:' +
              (saved ? '#A69FFF' : '#FFF') +
              '">' +
              (saved ? '★' : '☆') +
              '</span><span>' +
              (saved ? 'Saved' : 'Save') +
              '</span></button>' +
              '<button class="reel-rail-btn" data-share-reel="' +
              reel.id +
              '" type="button"><span>↗</span><span>' +
              (state.sharedReelId === reel.id ? 'Copied' : 'Share') +
              '</span></button>' +
              '</div></div>' +
              (prod
                ? '<button class="product-chip" data-nav="product:' +
                  prod.id +
                  '" type="button"><div class="product-chip-top"><span>' +
                  esc(prod.kind) +
                  '</span><span>' +
                  esc(prod.price) +
                  '</span></div><div class="product-chip-title">' +
                  esc(prod.title) +
                  '</div><div class="product-chip-sub">' +
                  esc(prod.partner) +
                  ' · Explore details →</div></button>'
                : '') +
              '</div></article>'
            );
          })
          .join('') +
        '</div>' +
        renderTabs('reels');
    } else if (route === 'messages') {
      var activeThread = state.activeThreadId
        ? state.messages.find(function (m) { return m.id === state.activeThreadId; })
        : null;
      if (activeThread) {
        var part = PROFILES[activeThread.participantId];
        html =
          '<div class="app-header msg-thread-header"><button class="back-btn msg-back-btn" id="btn-back-inbox" type="button">← Inbox</button>' +
          '<div class="msg-thread-identity"><span class="avatar msg-avatar" style="background:' +
          part.bg +
          '">' +
          esc(part.initials) +
          '</span><span class="msg-thread-copy"><strong>' +
          esc(part.name) +
          '</strong><span>@' +
          esc(part.username) +
          ' · ' +
          esc(part.accountType || 'Creator') +
          '</span></span></div></div>' +
          '<div class="app-scroll messages-chat-scroll" id="messages-chat-scroll">' +
          '<div class="msg-demo-notice">Simulated conversation · messages are stored locally in this demo only</div>' +
          activeThread.messages
            .map(function (m) {
              var isMe = m.sender === 'me';
              return (
                '<div class="msg-bubble ' +
                (isMe ? 'is-me' : 'is-them') +
                '"><span>' +
                esc(m.text) +
                '</span><span class="msg-bubble-time">' +
                esc(m.timeAgo) +
                '</span></div>'
              );
            })
            .join('') +
          '</div>' +
          '<div class="msg-composer">' +
          '<textarea class="input-field msg-composer-input" id="msg-draft" rows="1" placeholder="Write a message..."></textarea>' +
          '<button class="btn-primary msg-send-btn" id="btn-send-msg" type="button">Send</button></div>';
      } else {
        var threadQuery = state.threadSearch.trim().toLowerCase();
        var hasThreadQuery = threadQuery.length > 0;
        var filteredThreads = state.messages.filter(function (t) {
          if (!hasThreadQuery) return true;
          var p = PROFILES[t.participantId];
          return (
            p &&
            [p.name, p.username, p.role, p.accountType, t.lastMessage].some(function (value) {
              return String(value || '').toLowerCase().indexOf(threadQuery) !== -1;
            })
          );
        });
        var unreadThreads = state.messages.filter(function (t) {
          return t.unread;
        }).length;
        html =
          '<div class="app-header"><div><h2 class="app-header-title">Messages</h2><p class="app-header-sub">Demo inbox · simulated locally</p></div></div>' +
          '<div class="app-scroll messages-inbox">' +
          '<p class="messages-intro-copy">' +
          (unreadThreads > 0
            ? unreadThreads + ' unread conversation' + (unreadThreads === 1 ? '' : 's') + ' · '
            : '') +
          'Chat with creators, partners and local businesses in this prototype.</p>' +
          '<div class="msg-search-bar"><span class="msg-search-icon" aria-hidden="true">⌕</span>' +
          '<input id="msg-search" value="' +
          esc(state.threadSearch) +
          '" placeholder="Search conversations..." autocomplete="off" />' +
          (state.threadSearch.length > 0
            ? '<button class="msg-search-clear" data-clear-thread-search="1" type="button" aria-label="Clear search">✕</button>'
            : '') +
          '</div>' +
          (hasThreadQuery
            ? '<div class="msg-result-count">' +
              filteredThreads.length +
              ' conversation' +
              (filteredThreads.length === 1 ? '' : 's') +
              ' found</div>'
            : '') +
          (filteredThreads.length === 0
            ? '<div class="msg-empty-card"><strong>No conversations match</strong><span>Try a different name, username or keyword.</span><button class="msg-clear-search-btn" data-clear-thread-search="1" type="button">Clear search</button></div>'
            : filteredThreads
                .map(function (t) {
                  var p = PROFILES[t.participantId];
                  return (
                    '<button class="msg-thread-card" data-open-thread="' +
                    esc(t.id) +
                    '" type="button">' +
                    '<span class="avatar msg-avatar" style="background:' +
                    p.bg +
                    '">' +
                    esc(p.initials) +
                    '</span>' +
                    '<span class="msg-thread-body"><span class="msg-thread-top"><strong>' +
                    esc(p.name) +
                    '</strong><span>' +
                    esc(t.timeAgo) +
                    '</span></span><span class="msg-thread-meta">@' +
                    esc(p.username) +
                    ' · ' +
                    esc(p.accountType || 'Creator') +
                    '</span><span class="msg-thread-preview' +
                    (t.unread ? ' is-unread' : '') +
                    '">' +
                    esc(t.lastMessage) +
                    '</span></span>' +
                    (t.unread ? '<span class="msg-unread-dot" aria-label="Unread"></span>' : '') +
                    '</button>'
                  );
                })
                .join('')) +
          '</div>';
      }
    } else if (route === 'explore') {
      var queryText = state.searchQuery.trim();
      var hasQuery = queryText.length > 0;
      var searchResults = hasQuery
        ? getExploreResults(queryText)
        : { categories: [], offers: [], creators: [], brands: [], discoveries: [] };
      var resultCount =
        searchResults.categories.length +
        searchResults.offers.length +
        searchResults.creators.length +
        searchResults.brands.length +
        searchResults.discoveries.length;
      var suggestionsHtml = EXPLORE_SUGGESTIONS.map(function (term) {
        var active = queryText.toLowerCase() === term.toLowerCase();
        return (
          '<button class="pill-btn explore-chip' +
          (active ? ' is-active' : '') +
          '" data-search-tag="' +
          esc(term) +
          '" type="button">' +
          esc(term) +
          '</button>'
        );
      }).join('');
      var searchBlock =
        '<div class="explore-search-block">' +
        '<div class="explore-search-bar"><span class="explore-search-icon" aria-hidden="true">⌕</span>' +
        '<input id="explore-search" value="' +
        esc(state.searchQuery) +
        '" placeholder="Search products, stays, creators, brands..." autocomplete="off" />' +
        (state.searchQuery.length > 0
          ? '<button class="explore-clear-btn" data-clear-search="1" type="button" aria-label="Clear search">✕</button>'
          : '') +
        '</div>' +
        '<p class="explore-suggestion-label">TRY A DEMO SEARCH</p>' +
        '<div class="chip-wrap">' +
        suggestionsHtml +
        '</div></div>';

      var exploreBody = '';
      if (hasQuery) {
        exploreBody += renderExploreSectionHead(
          'Search results',
          resultCount +
            (resultCount === 1 ? ' match' : ' matches') +
            ' for “' +
            queryText +
            '” across products, places, categories, creators, brands and discoveries.',
        );
        if (resultCount === 0) {
          exploreBody +=
            '<div class="explore-empty">' +
            '<div style="font-size:34px" aria-hidden="true">🔍</div>' +
            '<strong>No matches for “' +
            esc(queryText) +
            '”</strong>' +
            '<p>Try a product, place, category, creator or brand — or pick one of the demo searches below.</p>' +
            '<button class="btn-secondary" data-clear-search="1" type="button" style="width:auto;padding:10px 16px">Clear search</button>' +
            '<p class="explore-suggestion-label" style="margin-top:4px">POPULAR DEMO SEARCHES</p>' +
            '<div class="chip-wrap" style="justify-content:center">' +
            EXPLORE_SUGGESTIONS.slice(0, 6)
              .map(function (term) {
                return (
                  '<button class="pill-btn explore-chip" data-search-tag="' +
                  esc(term) +
                  '" type="button">' +
                  esc(term) +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>';
        } else {
          exploreBody += '<div class="explore-results">';
          if (searchResults.categories.length) {
            exploreBody +=
              '<div class="explore-group"><p class="explore-group-title">Categories (' +
              searchResults.categories.length +
              ')</p>' +
              searchResults.categories
                .map(function (c) {
                  return (
                    '<button class="explore-result-row" data-nav="category:' +
                    esc(c.slug) +
                    '" type="button">' +
                    '<span class="explore-result-icon">' +
                    c.emoji +
                    '</span>' +
                    '<span class="explore-discovery-body"><span class="explore-discovery-title">' +
                    esc(c.label) +
                    '</span><span class="explore-discovery-meta">' +
                    esc((c.subtopics || []).join(' · ')) +
                    '</span></span><span class="explore-result-arrow">→</span></button>'
                  );
                })
                .join('') +
              '</div>';
          }
          if (searchResults.offers.length) {
            exploreBody +=
              '<div class="explore-group"><p class="explore-group-title">Products, places &amp; experiences (' +
              searchResults.offers.length +
              ')</p>' +
              searchResults.offers.map(renderProductChip).join('') +
              '</div>';
          }
          if (searchResults.creators.length) {
            exploreBody +=
              '<div class="explore-group"><p class="explore-group-title">Creators (' +
              searchResults.creators.length +
              ')</p>' +
              searchResults.creators
                .map(function (p) {
                  return renderCreatorCard(p, false);
                })
                .join('') +
              '</div>';
          }
          if (searchResults.brands.length) {
            exploreBody +=
              '<div class="explore-group"><p class="explore-group-title">Brands &amp; businesses (' +
              searchResults.brands.length +
              ')</p>' +
              searchResults.brands
                .map(function (pt) {
                  return renderBrandCard(pt, false);
                })
                .join('') +
              '</div>';
          }
          if (searchResults.discoveries.length) {
            exploreBody +=
              '<div class="explore-group"><p class="explore-group-title">Discoveries (' +
              searchResults.discoveries.length +
              ')</p>' +
              searchResults.discoveries
                .map(function (p) {
                  return renderDiscoveryRow(p, null);
                })
                .join('') +
              '</div>';
          }
          exploreBody += '</div>';
        }
      } else {
        var trendingPosts = state.posts
          .slice()
          .sort(function (a, b) {
            return b.likes - a.likes;
          })
          .slice(0, 3);
        var recentPosts = state.posts.slice(0, 4);
        var creatorList = Object.keys(PROFILES).map(function (k) {
          return PROFILES[k];
        });
        var brandList = Object.keys(PARTNERS).map(function (k) {
          return PARTNERS[k];
        });
        var popularOffers = Object.keys(PRODUCTS).map(function (k) {
          return PRODUCTS[k];
        });

        exploreBody +=
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Explore by category',
            'Five main categories — open one for related creators, products, places and discoveries.',
          ) +
          CATEGORIES.map(function (c) {
            var postCount = state.posts.filter(function (p) {
              return p.category === c.slug;
            }).length;
            var offerCount = popularOffers.filter(function (p) {
              return p.category === c.slug;
            }).length;
            return (
              '<button class="explore-cat-card" data-nav="category:' +
              c.slug +
              '" type="button">' +
              '<span class="explore-cat-top"><span class="explore-cat-emoji">' +
              c.emoji +
              '</span><span class="explore-cat-title-wrap"><span class="explore-cat-title">' +
              esc(c.label) +
              '</span><span class="explore-cat-meta">' +
              offerCount +
              (offerCount === 1 ? ' pick' : ' picks') +
              ' · ' +
              postCount +
              (postCount === 1 ? ' discovery' : ' discoveries') +
              '</span></span><span class="explore-cat-arrow">→</span></span>' +
              '<span class="explore-cat-desc">' +
              esc(c.desc) +
              '</span><span class="explore-subtopics">' +
              (c.subtopics || [])
                .map(function (subtopic) {
                  return '<span class="explore-subtopic">' + esc(subtopic) + '</span>';
                })
                .join('') +
              '</span></button>'
            );
          }).join('') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Trending discoveries',
            'Most-liked finds across KURIVA right now.',
          ) +
          trendingPosts
            .map(function (post, idx) {
              return renderDiscoveryRow(post, 'Trending #' + (idx + 1));
            })
            .join('') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Recommended creators & brands',
            'Independent voices and local businesses to follow and explore.',
          ) +
          '<div class="explore-rail">' +
          creatorList
            .map(function (p) {
              return renderCreatorCard(p, true);
            })
            .join('') +
          brandList
            .map(function (pt) {
              return renderBrandCard(pt, true);
            })
            .join('') +
          '</div></div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Popular products & places',
            'Top-rated products, stays and experiences from demo partners.',
          ) +
          popularOffers.map(renderProductChip).join('') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Recently added discoveries',
            'Fresh community finds, newest first.',
          ) +
          recentPosts
            .map(function (post) {
              return renderDiscoveryRow(post, null);
            })
            .join('') +
          '</div>';
      }

      html =
        '<div class="app-header"><div><h2 class="app-header-title">Explore</h2><p class="app-header-sub">Search products, places, creators &amp; brands</p></div></div>' +
        '<div class="app-scroll">' +
        searchBlock +
        exploreBody +
        '</div>' +
        renderTabs('explore');
    } else if (route === 'create') {
      var draft = state.createDraft;
      var draftMedia = getCreateMedia(draft);
      var draftKind = getCreateKind(draft.kind);
      var draftLabels = getPartnerFieldLabels(draft.kind);
      html =
        '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Create Discovery</h2><span></span></div>' +
        '<div class="app-scroll create-scroll">' +
        '<p class="create-intro">Share a discovery with the KURIVA community. Publishing is simulated and appears in your Home feed on this device.</p>' +
        '<div class="create-section"><strong class="create-label">Discovery media</strong><span class="create-helper">Upload a placeholder or pick one of the demo visuals.</span>' +
        '<button class="create-upload-tile' +
        (draft.uploaded ? ' is-active' : '') +
        '" data-create-upload="1" type="button" aria-pressed="' +
        (draft.uploaded ? 'true' : 'false') +
        '"><span class="create-upload-icon">＋</span><span class="create-upload-copy"><strong>' +
        (draft.uploaded ? 'Demo upload attached' : 'Upload photo or video') +
        '</strong><span>' +
        (draft.uploaded
          ? 'Placeholder media ready for preview'
          : 'Upload placeholder · no real file is sent') +
        '</span></span><span class="create-upload-check">' +
        (draft.uploaded ? '✓' : '→') +
        '</span></button>' +
        '<div class="create-media-grid">' +
        DEMO_CREATE_MEDIA.map(function (item) {
          var active = !draft.uploaded && draft.mediaId === item.id;
          return (
            '<button class="create-media-tile' +
            (active ? ' is-active' : '') +
            '" data-create-media="' +
            esc(item.id) +
            '" type="button" aria-pressed="' +
            (active ? 'true' : 'false') +
            '" style="background:' +
            item.tone +
            '"><span class="create-media-emoji">' +
            item.emoji +
            '</span><span class="create-media-label">' +
            esc(item.label) +
            '</span>' +
            (active ? '<span class="create-media-check">✓</span>' : '') +
            '</button>'
          );
        }).join('') +
        '</div></div>' +
        '<label class="create-label" for="create-title">Title</label>' +
        '<input class="input-field" id="create-title" value="' +
        esc(draft.title) +
        '" placeholder="e.g., Quiet rooftop bakery in Bandra..." autocomplete="off" />' +
        '<label class="create-label" for="create-caption">Description</label>' +
        '<textarea class="textarea-field create-textarea" id="create-caption" rows="4" placeholder="Share honest context, what stood out, and who it\'s great for...">' +
        esc(draft.caption) +
        '</textarea>' +
        '<div class="create-section"><strong class="create-label">Category</strong><div class="create-chip-row">' +
        CATEGORIES.map(function (c) {
          var active = draft.category === c.slug;
          return (
            '<button class="create-chip' +
            (active ? ' is-coral' : '') +
            '" data-create-cat="' +
            esc(c.slug) +
            '" type="button" aria-pressed="' +
            (active ? 'true' : 'false') +
            '">' +
            c.emoji +
            ' ' +
            esc(c.label) +
            '</button>'
          );
        }).join('') +
        '</div></div>' +
        '<div class="create-section"><strong class="create-label">Discovery type</strong><div class="create-chip-row">' +
        CREATE_KINDS.map(function (item) {
          var active = draft.kind === item.key;
          return (
            '<button class="create-chip' +
            (active ? ' is-indigo' : '') +
            '" data-create-kind="' +
            esc(item.key) +
            '" type="button" aria-pressed="' +
            (active ? 'true' : 'false') +
            '">' +
            item.emoji +
            ' ' +
            esc(item.label) +
            '</button>'
          );
        }).join('') +
        '</div></div>' +
        '<div class="create-section"><strong class="create-label">Product or place information</strong><span class="create-helper">Optional context for the place or product you are recommending.</span>' +
        '<label class="create-sublabel" for="create-location">Location (optional)</label>' +
        '<input class="input-field" id="create-location" value="' +
        esc(draft.location) +
        '" placeholder="e.g., Bengaluru or Online" autocomplete="off" />' +
        '<label class="create-sublabel" for="create-partner-name">' +
        esc(draftLabels.name) +
        '</label>' +
        '<input class="input-field" id="create-partner-name" value="' +
        esc(draft.partnerName) +
        '" placeholder="' +
        esc(draftLabels.namePlaceholder) +
        '" autocomplete="off" />' +
        '<label class="create-sublabel" for="create-partner-detail">' +
        esc(draftLabels.detail) +
        '</label>' +
        '<input class="input-field" id="create-partner-detail" value="' +
        esc(draft.partnerDetail) +
        '" placeholder="' +
        esc(draftLabels.detailPlaceholder) +
        '" autocomplete="off" />' +
        '<label class="create-sublabel" for="create-partner-link">External partner link (demo field)</label>' +
        '<input class="input-field" id="create-partner-link" value="' +
        esc(draft.partnerLink) +
        '" placeholder="https://partner.example/your-find" inputmode="url" autocomplete="off" />' +
        '<span class="create-helper is-muted">Demo field only — this link is shown in the preview and is never opened or sent.</span>' +
        '</div>' +
        '<div class="create-section"><div class="create-preview-heading"><strong class="create-label">Preview</strong><span class="create-preview-badge">LIVE PREVIEW</span></div>' +
        '<div id="create-preview">' +
        renderCreatePreview(draft) +
        '</div></div>' +
        (draft.error
          ? '<div class="create-error" id="create-error" role="alert">' + esc(draft.error) + '</div>'
          : '<div class="create-error" id="create-error" role="alert" hidden></div>') +
        '<button class="btn-primary" id="btn-publish" type="button">Publish Discovery (Simulated)</button>' +
        '</div>';
    } else if (route === 'saved') {
      var savedIds = getUniqueSavedItemIds();
      var savedItems = savedIds
        .map(function (itemId) {
          return resolveSavedItem(itemId);
        })
        .filter(Boolean);
      var collectionCards = state.collections
        .map(function (col) {
          var items = resolveCollectionItems(col);
          var preview = items
            .slice(0, 2)
            .map(function (item) {
              return item.title;
            })
            .join(' · ');
          return (
            '<div class="saved-collection-card">' +
            '<button class="saved-collection-main" data-nav="collection:' +
            esc(col.id) +
            '" type="button"><span class="saved-emoji-wrap is-collection">' +
            getCollectionEmoji(col.name) +
            '</span><span class="saved-collection-body"><span class="saved-collection-title">' +
            esc(col.name) +
            '</span><span class="saved-collection-desc">' +
            esc(col.description || 'Your curated KURIVA list') +
            '</span><span class="saved-collection-meta">' +
            formatSavedCount(items.length) +
            (items.length ? ' · ' + esc(preview) : ' · Empty collection') +
            '</span></span><span class="saved-arrow">→</span></button>' +
            '<div class="saved-card-actions">' +
            '<button class="saved-action-btn" data-rename-col="' +
            esc(col.id) +
            '" type="button" aria-label="Rename ' +
            esc(col.name) +
            '">✎ Rename</button>' +
            '<button class="saved-action-btn is-primary" data-nav="collection:' +
            esc(col.id) +
            '" type="button">Open collection →</button>' +
            '</div></div>'
          );
        })
        .join('');

      html =
        '<div class="app-header"><div><h2 class="app-header-title">Saved</h2><p class="app-header-sub">Collections, products, places, reels &amp; posts</p></div></div>' +
        '<div class="app-scroll">' +
        renderSavedToast() +
        '<div class="saved-summary-row">' +
        '<div class="saved-summary-card"><strong>' +
        savedItems.length +
        '</strong><span>Saved items</span></div>' +
        '<div class="saved-summary-card"><strong>' +
        state.collections.length +
        '</strong><span>Collections</span></div>' +
        '</div>' +
        '<div class="saved-section-head"><h3>Your collections</h3><p>Open a collection, rename it, or add discoveries while saving.</p></div>' +
        '<div class="saved-create-row"><input class="input-field" id="new-col-name" placeholder="New collection name..." /><button class="btn-primary" id="btn-add-col" type="button" style="width:auto">＋ New</button></div>' +
        (state.collections.length === 0
          ? '<div class="saved-empty-card"><strong>No collections yet</strong><p>Create a collection to organize products, places, reels and posts you want to revisit.</p></div>'
          : collectionCards) +
        '<div class="saved-section-head"><h3>All saved items</h3><p>Everything saved across your collections. Unsave an item to remove it from every collection.</p></div>' +
        (savedItems.length === 0
          ? '<div class="saved-empty-card"><strong>Nothing saved yet</strong><p>Tap Save on a discovery, product, place or reel from Home, Reels or Explore to keep it here.</p></div>'
          : savedItems
              .map(function (item) {
                return renderSavedItemCard(
                  item,
                  [
                    {
                      label: 'Collections',
                      attrs: 'data-open-save="' + esc(item.id) + '"',
                      tone: 'primary',
                    },
                    {
                      label: 'Unsave',
                      attrs: 'data-unsave-item="' + esc(item.id) + '"',
                      tone: 'danger',
                    },
                  ],
                  getSavedItemNote(item.id),
                );
              })
              .join('')) +
        '</div>' +
        renderTabs('saved');
    } else if (route.indexOf('collection:') === 0) {
      var collectionId = route.slice(11);
      var collection = findCollection(collectionId);
      if (!collection) {
        html =
          '<div class="app-header"><button class="back-btn" data-nav="saved" type="button">← Saved</button><h2 class="app-header-title">Collection</h2><span></span></div>' +
          '<div class="app-scroll">' +
          '<div class="saved-empty-card"><strong>Collection not found</strong><p>It may have been renamed or removed from this prototype.</p></div>' +
          '</div>' +
          renderTabs('saved');
      } else {
        var collectionItems = resolveCollectionItems(collection);
        var otherCollectionItems = getUniqueSavedItemIds()
          .filter(function (itemId) {
            return collection.items.indexOf(itemId) === -1;
          })
          .map(function (itemId) {
            return resolveSavedItem(itemId);
          })
          .filter(Boolean);
        html =
          '<div class="app-header"><button class="back-btn" data-nav="saved" type="button">← Saved</button><h2 class="app-header-title">Collection</h2><span></span></div>' +
          '<div class="app-scroll">' +
          renderSavedToast() +
          '<div class="saved-collection-hero">' +
          '<div class="saved-hero-top"><span class="saved-emoji-wrap is-hero">' +
          getCollectionEmoji(collection.name) +
          '</span><span class="saved-hero-title-wrap"><span class="saved-kicker">SAVED COLLECTION</span><h2>' +
          esc(collection.name) +
          '</h2></span></div>' +
          '<p class="saved-hero-desc">' +
          esc(collection.description || 'Your curated KURIVA list') +
          '</p>' +
          '<div class="saved-hero-footer"><span class="saved-hero-meta">' +
          formatSavedCount(collectionItems.length) +
          ' · Products, places, reels &amp; posts</span>' +
          '<button class="saved-action-btn" data-rename-col="' +
          esc(collection.id) +
          '" type="button" aria-label="Rename ' +
          esc(collection.name) +
          '">✎ Rename</button></div>' +
          '</div>' +
          '<div class="saved-section-head"><h3>Items in this collection</h3><p>Open an item, manage which collections it belongs to, or remove it from this collection.</p></div>' +
          (collectionItems.length === 0
            ? '<div class="saved-empty-card"><strong>This collection is empty</strong><p>Add a saved discovery below, or save something new from Home, Reels or Explore.</p></div>'
            : collectionItems
                .map(function (item) {
                  return renderSavedItemCard(item, [
                    {
                      label: 'Collections',
                      attrs: 'data-open-save="' + esc(item.id) + '"',
                      tone: 'primary',
                    },
                    {
                      label: 'Remove from collection',
                      attrs:
                        'data-remove-from-col="' +
                        esc(item.id) +
                        '" data-col-id="' +
                        esc(collection.id) +
                        '"',
                      tone: 'danger',
                    },
                  ]);
                })
                .join('')) +
          '<div class="saved-section-head"><h3>Add from your saved items</h3><p>Saved finds that are not in this collection yet.</p></div>' +
          (otherCollectionItems.length === 0
            ? '<p class="saved-empty-note">' +
              (collectionItems.length === 0
                ? 'Nothing else is saved yet. Save a discovery from Home, Reels or Explore to add more here.'
                : 'Every saved item is already in this collection.') +
              '</p>'
            : otherCollectionItems
                .map(function (item) {
                  return renderSavedItemCard(
                    item,
                    [
                      {
                        label: '＋ Add to collection',
                        attrs:
                          'data-add-to-col="' +
                          esc(item.id) +
                          '" data-col-id="' +
                          esc(collection.id) +
                          '"',
                        tone: 'primary',
                      },
                    ],
                    'Not in this collection yet',
                  );
                })
                .join('')) +
          '</div>' +
          renderTabs('saved');
      }
    } else if (route === 'profile') {
      var me = PROFILES.u_maya;
      var myPosts = state.posts.filter(function (p) {
        return p.authorId === 'u_maya';
      });
      var myReels = state.reels.filter(function (r) {
        return r.authorId === 'u_maya';
      });
      var savedCount = getUniqueSavedItemIds().length;
      var activeProfileTab = state.profileTab === 'reels' ? 'reels' : 'posts';
      var profilePostsHtml = myPosts.length
        ? myPosts.map(renderPostCard).join('')
        : '<div class="profile-empty-card"><strong>No posts yet</strong><span>Share your first discovery to start your posts grid.</span><button class="btn-secondary" data-nav="create" type="button">Create a discovery</button></div>';
      var profileReelsHtml = myReels.length
        ? myReels
            .map(function (reel) {
              return (
                '<button class="profile-reel-card" data-nav="reels" type="button" style="background:' +
                reel.backdrop +
                '"><span class="profile-reel-top"><span class="profile-reel-emoji">' +
                reel.emoji +
                '</span><span class="profile-reel-duration">▶ ' +
                esc(reel.duration) +
                '</span></span><span class="profile-reel-title">' +
                esc(reel.title) +
                '</span><span class="profile-reel-meta">' +
                esc(reel.category) +
                ' · ' +
                reel.likes +
                ' likes · Open in Reels →</span></button>'
              );
            })
            .join('')
        : '<div class="profile-empty-card"><strong>No reels yet</strong><span>Reels you publish will show up here.</span></div>';

      html =
        '<div class="app-header"><div><h2 class="app-header-title">Profile</h2><p class="app-header-sub">Demo account</p></div></div>' +
        '<div class="app-scroll profile-scroll">' +
        '<div class="profile-card">' +
        '<div class="profile-cover"><span class="profile-cover-orb is-large"></span><span class="profile-cover-orb is-small"></span></div>' +
        '<div class="profile-body">' +
        '<div class="profile-avatar-row"><span class="profile-avatar-ring" style="background:' +
        me.bg +
        '"><img class="profile-avatar-img" src="avatar-maya.png" alt="Demo profile image" /></span>' +
        '<button class="profile-edit-btn" id="btn-edit-profile" type="button">✎ Edit Profile</button></div>' +
        '<div class="profile-name-block"><div class="profile-name" id="profile-display-name">' +
        esc(me.name) +
        '</div><div class="profile-meta-line"><span class="profile-handle" id="profile-username">@' +
        esc(me.username) +
        '</span><span class="profile-account-pill" id="profile-account-type">' +
        esc(me.accountType || 'Creator') +
        '</span></div>' +
        '<div class="profile-role">' +
        esc(me.role) +
        ' · Demo profile</div>' +
        '<p class="profile-bio" id="profile-bio">' +
        esc(me.bio || 'Add a short bio so people know what you share.') +
        '</p></div>' +
        '<div class="profile-stats"><div class="profile-stat"><strong>' +
        myPosts.length +
        '</strong><span>Posts</span></div><span class="profile-stat-divider"></span><div class="profile-stat"><strong>' +
        myReels.length +
        '</strong><span>Reels</span></div><span class="profile-stat-divider"></span><div class="profile-stat"><strong>' +
        Number(me.followers || 12840).toLocaleString('en-IN') +
        '</strong><span>Followers</span></div></div>' +
        '</div></div>' +
        '<div class="profile-shortcuts">' +
        '<button class="profile-shortcut" data-nav="saved" type="button"><span class="profile-shortcut-icon">★</span><span class="profile-shortcut-copy"><strong>Saved content</strong><span>' +
        savedCount +
        ' ' +
        (savedCount === 1 ? 'item' : 'items') +
        ' · ' +
        state.collections.length +
        ' ' +
        (state.collections.length === 1 ? 'collection' : 'collections') +
        '</span></span><span class="profile-shortcut-arrow">→</span></button>' +
        '<button class="profile-shortcut" data-nav="settings" type="button"><span class="profile-shortcut-icon is-muted">⚙</span><span class="profile-shortcut-copy"><strong>Settings</strong><span>Theme, account &amp; prototype info</span></span><span class="profile-shortcut-arrow">→</span></button>' +
        '</div>' +
        '<div class="profile-tabs" role="tablist"><button class="profile-tab' +
        (activeProfileTab === 'posts' ? ' is-active' : '') +
        '" data-profile-tab="posts" type="button" role="tab" aria-selected="' +
        (activeProfileTab === 'posts' ? 'true' : 'false') +
        '">Posts (' +
        myPosts.length +
        ')</button><button class="profile-tab' +
        (activeProfileTab === 'reels' ? ' is-active' : '') +
        '" data-profile-tab="reels" type="button" role="tab" aria-selected="' +
        (activeProfileTab === 'reels' ? 'true' : 'false') +
        '">Reels (' +
        myReels.length +
        ')</button></div>' +
        (activeProfileTab === 'posts' ? profilePostsHtml : profileReelsHtml) +
        '</div>' +
        renderTabs('profile');
    } else if (route === 'settings') {
      var settingsMe = PROFILES.u_maya;
      html =
        '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Settings</h2><span></span></div>' +
        '<div class="app-scroll settings-scroll">' +
        '<div class="settings-card"><div class="settings-account-row"><span class="profile-avatar-ring is-small" style="background:' +
        settingsMe.bg +
        '"><img class="profile-avatar-img" src="avatar-maya.png" alt="Demo profile image" /></span><span class="settings-account-copy"><strong>' +
        esc(settingsMe.name) +
        '</strong><span>@' +
        esc(settingsMe.username) +
        '</span><span class="profile-account-pill is-align-start">' +
        esc(settingsMe.accountType || 'Creator') +
        ' account · Demo</span></span></div></div>' +
        '<div class="settings-section"><h3>Appearance</h3><div class="settings-card"><p>Currently using ' +
        (state.dark ? 'dark' : 'light') +
        ' theme. Your preference applies across KURIVA for this session.</p><button class="btn-secondary" id="settings-theme-toggle" type="button">' +
        (state.dark ? 'Switch to Light Theme' : 'Switch to Dark Theme') +
        '</button></div></div>' +
        '<div class="settings-section"><h3>Prototype data</h3><div class="settings-card"><div class="settings-info-row"><span>Posts</span><strong>' +
        state.posts.length +
        '</strong></div><div class="settings-divider"></div><div class="settings-info-row"><span>Collections</span><strong>' +
        state.collections.length +
        '</strong></div><p>This is a local prototype. Profile edits and saved collections stay in this browser; publishing and messages are simulated and never sent to a server.</p></div></div>' +
        '<div class="settings-section"><h3>Shortcuts</h3><button class="settings-link-row" data-nav="saved" type="button"><strong>★ Saved content</strong><span>→</span></button><button class="settings-link-row" data-nav="profile" type="button"><strong>☺ Back to profile</strong><span>→</span></button></div>' +
        '</div>';
    } else if (route.indexOf('post:') === 0) {
      var post = state.posts.find(function (p) { return p.id === route.slice(5); });
      if (post) {
        var prod = post.productId ? PRODUCTS[post.productId] : null;
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Discovery</h2><span></span></div>' +
          '<div class="app-scroll">' +
          '<div class="hero-tile"><span class="hero-emoji">' +
          post.emoji +
          '</span><span class="hero-kind">' +
          esc(post.kind) +
          '</span></div>' +
          '<h2 style="margin:0;font-size:20px">' +
          esc(post.title) +
          '</h2><p class="post-caption">' +
          esc(post.caption) +
          '</p>' +
          (post.partnerName || post.partnerDetail || post.partnerLink
            ? '<div class="post-partner-box is-detail"><span class="post-partner-kicker">PRODUCT / PLACE INFO · DEMO</span>' +
              (post.partnerName
                ? '<span class="post-partner-title">' + esc(post.partnerName) + '</span>'
                : '') +
              (post.partnerDetail
                ? '<span class="post-partner-meta">' + esc(post.partnerDetail) + '</span>'
                : '') +
              (post.partnerLink
                ? '<span class="post-partner-link">↗ External partner link (demo): ' +
                  esc(post.partnerLink) +
                  '</span>'
                : '') +
              '</div>'
            : '') +
          '<button class="btn-secondary" data-open-save="' +
          esc(post.id) +
          '" type="button">' +
          (isSaved(post.id) ? '★ Saved in Collections' : '☆ Save to Collections') +
          '</button>' +
          (prod
            ? '<div class="disclosure-box"><div class="disclosure-label">TRANSPARENT AFFILIATE LINK</div>' +
              esc(prod.disclosure) +
              '</div><button class="product-chip" data-nav="product:' +
              prod.id +
              '" type="button"><div class="product-chip-top"><span>' +
              esc(prod.kind) +
              '</span><span>' +
              esc(prod.price) +
              '</span></div><div class="product-chip-title">' +
              esc(prod.title) +
              '</div><div class="product-chip-sub">Open details &amp; partner link →</div></button>'
            : '') +
          '</div>';
      }
    } else if (route.indexOf('product:') === 0) {
      var item = PRODUCTS[route.slice(8)];
      if (item) {
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Details</h2><span></span></div>' +
          '<div class="app-scroll">' +
          '<span class="cat-tag" style="align-self:flex-start;background:var(--bg-success-soft);color:var(--text-success)">✓ Demo partner (prototype) · ' +
          esc(item.partner) +
          '</span>' +
          '<h2 style="margin:0;font-size:22px">' +
          esc(item.title) +
          '</h2><p class="post-caption">' +
          esc(item.subtitle) +
          '</p><strong style="font-size:20px">' +
          esc(item.price) +
          '</strong>' +
          '<div class="card">' +
          item.highlights.map(function (h) { return '<div style="font-size:13px">• ' + esc(h) + '</div>'; }).join('') +
          '</div>' +
          '<div class="disclosure-box"><div class="disclosure-label">TRANSPARENT AFFILIATE LINK</div>' +
          esc(item.disclosure) +
          '</div>' +
          '<button class="btn-primary" data-nav="leaving:' +
          item.id +
          '" type="button">Visit ' +
          esc(item.partner) +
          ' →</button>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          '<button class="btn-secondary" data-open-save="' +
          item.id +
          '" type="button">' +
          (isSaved(item.id) ? '★ Saved' : '☆ Save') +
          '</button>' +
          '<button class="btn-outline" data-open-report="' +
          item.id +
          '" type="button">Report Listing</button>' +
          '</div></div>';
      }
    } else if (route.indexOf('leaving:') === 0) {
      var leavingItem = PRODUCTS[route.slice(8)];
      if (leavingItem) {
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Leaving KURIVA</h2><span></span></div>' +
          '<div class="app-scroll" style="justify-content:center">' +
          '<div class="card">' +
          '<div class="disclosure-label">EXTERNAL HANDOFF</div>' +
          '<h2 style="margin:0">You are leaving KURIVA</h2>' +
          '<p class="post-caption">Opening simulated partner page for <strong>' +
          esc(leavingItem.partner) +
          '</strong>. No live tracking or payment occurs in Prototype 1.</p>' +
          '<div style="background:var(--bg-muted);padding:10px;border-radius:10px;font-size:12px;word-break:break-all;color:var(--text-indigo)">' +
          esc(leavingItem.url) +
          '</div>' +
          '<button class="btn-primary" data-nav="partner:' +
          leavingItem.id +
          '" type="button">Continue to ' +
          esc(leavingItem.domain) +
          ' →</button>' +
          '<button class="btn-outline" data-back="1" type="button">Cancel</button>' +
          '</div></div>';
      }
    } else if (route.indexOf('partner:') === 0) {
      var partnerKey = route.slice(8);
      var brandPartner = PARTNERS[partnerKey];
      var partnerItem = PRODUCTS[partnerKey];
      if (brandPartner) {
        var brandProducts = Object.keys(PRODUCTS)
          .map(function (k) { return PRODUCTS[k]; })
          .filter(function (p) { return p.partner === brandPartner.name; });
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">Brand &amp; Partner</h2><span></span></div>' +
          '<div style="background:#14122B;color:#FFF;padding:8px 12px;font-size:11px;font-weight:700;text-align:center">MOCK PARTNER SITE · ' +
          esc(brandPartner.domain) +
          ' · PROTOTYPE 1 DEMO</div>' +
          '<div class="app-scroll">' +
          '<h2 style="margin:6px 0 0;font-size:22px">' +
          esc(brandPartner.name) +
          '</h2><p class="post-caption">' +
          esc(brandPartner.tagline) +
          '</p>' +
          '<span class="cat-tag" style="align-self:flex-start;background:var(--bg-success-soft);color:var(--text-success)">✓ Demo partner · ' +
          esc(brandPartner.category) +
          ' · ' +
          esc(brandPartner.location) +
          '</span>' +
          '<div class="card"><strong style="font-size:14px">Partner highlights</strong>' +
          brandPartner.highlights
            .map(function (h) {
              return '<div style="font-size:13px">✓ ' + esc(h) + '</div>';
            })
            .join('') +
          '</div>' +
          (brandProducts.length
            ? '<div class="explore-section">' +
              renderExploreSectionHead(
                'Featured picks',
                'Products and experiences from this demo partner.',
              ) +
              brandProducts.map(renderProductChip).join('') +
              '</div>'
            : '') +
          '<button class="btn-primary" disabled style="opacity:0.5" type="button">' +
          esc(brandPartner.ctaLabel) +
          ' · Disabled (Demo)</button>' +
          '<p class="post-caption" style="text-align:center">Checkout &amp; live partner actions are intentionally disabled in Prototype 1.</p>' +
          '<button class="btn-secondary" data-back="1" type="button">← Return to KURIVA</button>' +
          '</div>';
      } else if (partnerItem) {
        html =
          '<div style="background:#14122B;color:#FFF;padding:8px 12px;font-size:11px;font-weight:700;text-align:center">MOCK PARTNER SITE · ' +
          esc(partnerItem.domain) +
          ' · PROTOTYPE 1 DEMO</div>' +
          '<div class="app-scroll">' +
          '<h2 style="margin:6px 0 0;font-size:22px">' +
          esc(partnerItem.partner) +
          '</h2><p class="post-caption">' +
          esc(partnerItem.title) +
          ' — ' +
          esc(partnerItem.price) +
          '</p>' +
          '<div class="card">' +
          partnerItem.highlights.map(function (h) { return '<div style="font-size:13px">✓ ' + esc(h) + '</div>'; }).join('') +
          '</div>' +
          '<button class="btn-primary" disabled style="opacity:0.5" type="button">Partner Checkout Disabled (Demo)</button>' +
          '<button class="btn-secondary" data-back="1" type="button">← Return to KURIVA</button>' +
          '</div>';
      }
    } else if (route.indexOf('category:') === 0) {
      var slug = route.slice(9);
      var catMeta = CATEGORIES.filter(function (c) { return c.slug === slug; })[0];
      var catPosts = state.posts.filter(function (p) { return p.category === slug; });
      var catProducts = Object.keys(PRODUCTS)
        .map(function (k) { return PRODUCTS[k]; })
        .filter(function (p) { return p.category === slug; });
      var catBrands = Object.keys(PARTNERS)
        .map(function (k) { return PARTNERS[k]; })
        .filter(function (pt) { return pt.category === slug; });
      var catCreatorIds = {};
      catPosts.forEach(function (p) { catCreatorIds[p.authorId] = true; });
      var catCreators = Object.keys(PROFILES)
        .map(function (k) { return PROFILES[k]; })
        .filter(function (p) { return catCreatorIds[p.id]; });
      if (catMeta) {
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Explore</button><h2 class="app-header-title">' +
          esc(catMeta.label) +
          '</h2><span></span></div>' +
          '<div class="app-scroll">' +
          '<div class="explore-hero">' +
          '<div class="explore-hero-top"><span class="explore-hero-emoji">' +
          catMeta.emoji +
          '</span><span><span class="explore-hero-kicker">CATEGORY DISCOVERY</span><h2>' +
          esc(catMeta.label) +
          '</h2></span></div>' +
          '<p class="explore-hero-desc">' +
          esc(catMeta.desc) +
          '</p>' +
          '<span class="explore-hero-meta">' +
          catProducts.length +
          (catProducts.length === 1 ? ' pick' : ' picks') +
          ' · ' +
          catPosts.length +
          (catPosts.length === 1 ? ' discovery' : ' discoveries') +
          '</span>' +
          '<p class="explore-suggestion-label">EXPLORE WITHIN</p>' +
          '<div class="chip-wrap">' +
          (catMeta.subtopics || [])
            .map(function (subtopic) {
              return '<span class="explore-subtopic">' + esc(subtopic) + '</span>';
            })
            .join('') +
          '</div></div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Recommended creators & brands',
            'People and businesses sharing ' + catMeta.label.toLowerCase() + ' discoveries.',
          ) +
          (catCreators.length
            ? '<p class="explore-group-title">Creators</p><div class="explore-rail">' +
              catCreators
                .map(function (p) {
                  return renderCreatorCard(p, true);
                })
                .join('') +
              '</div>'
            : '') +
          (catBrands.length
            ? '<p class="explore-group-title">Brands &amp; businesses</p><div class="explore-rail">' +
              catBrands
                .map(function (pt) {
                  return renderBrandCard(pt, true);
                })
                .join('') +
              '</div>'
            : '') +
          (!catCreators.length && !catBrands.length
            ? '<p class="post-caption">No creator or brand recommendations yet.</p>'
            : '') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Product & place picks',
            'Featured products, stays and experiences in ' + catMeta.label + '.',
          ) +
          (catProducts.length
            ? catProducts.map(renderProductChip).join('')
            : '<div class="card"><p class="post-caption" style="margin:0">No picks yet in this category.</p></div>') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead(
            'Discoveries in ' + catMeta.label,
            'Community posts, guides and reviews from this category.',
          ) +
          (catPosts.length
            ? catPosts.map(renderPostCard).join('')
            : '<div class="card"><p class="post-caption" style="margin:0">No discoveries yet in this category.</p></div>') +
          '</div>' +
          '<div class="explore-section">' +
          renderExploreSectionHead('Browse another category', 'All five main KURIVA categories.') +
          '<div class="chip-wrap">' +
          CATEGORIES.filter(function (c) {
            return c.slug !== slug;
          })
            .map(function (c) {
              return (
                '<button class="pill-btn explore-chip" data-nav="category:' +
                c.slug +
                '" type="button">' +
                c.emoji +
                ' ' +
                esc(c.label) +
                '</button>'
              );
            })
            .join('') +
          '</div></div>' +
          '</div>';
      }
    } else if (route.indexOf('profile:') === 0) {
      var uname = route.slice(8);
      var prof = Object.keys(PROFILES)
        .map(function (k) { return PROFILES[k]; })
        .find(function (p) { return p.username === uname; });
      if (prof) {
        var profPosts = state.posts.filter(function (p) { return p.authorId === prof.id; });
        html =
          '<div class="app-header"><button class="back-btn" data-back="1" type="button">← Back</button><h2 class="app-header-title">@' +
          esc(prof.username) +
          '</h2><span></span></div>' +
          '<div class="app-scroll">' +
          '<div class="card"><div class="author-btn"><span class="avatar" style="background:' +
          prof.bg +
          '">' +
          prof.initials +
          '</span><span><div class="author-name">' +
          esc(prof.name) +
          '</div><div class="author-meta">@' +
          esc(prof.username) +
          ' · ' +
          esc(prof.role) +
          '</div></span></div><div style="display:flex;gap:6px;flex-wrap:wrap"><span class="profile-account-pill">' +
          esc(prof.accountType || 'Creator') +
          '</span><span class="profile-account-pill is-muted">Demo profile</span></div><p class="post-caption">' +
          esc(prof.bio) +
          '</p></div>' +
          profPosts.map(renderPostCard).join('') +
          '</div>';
      }
    }

    var currentReels = viewport.querySelector('.reels-snap');
    if (currentReels) state.reelScrollTop = currentReels.scrollTop;

    viewport.innerHTML = html;
    var nextReels = viewport.querySelector('.reels-snap');
    if (nextReels) nextReels.scrollTop = state.reelScrollTop || 0;
    renderModal();
    wireModalEvents();
    wireEvents();
  }

  function renderModal() {
    if (state.storyViewer) {
      var acct = STORIES[state.storyViewer.accountIdx];
      var slide = acct && acct.slides[state.storyViewer.slideIdx];
      if (!acct || !slide) {
        state.storyViewer = null;
        modalRoot.innerHTML = '';
        return;
      }
      state.seenStories[acct.id] = true;
      var sProd = slide.productId ? PRODUCTS[slide.productId] : null;
      modalRoot.innerHTML =
        '<div class="story-viewer" style="background:' +
        slide.backdrop +
        '">' +
        '<div>' +
        '<div class="story-progress">' +
        acct.slides
          .map(function (_s, i) {
            return '<span class="story-bar' + (i <= state.storyViewer.slideIdx ? ' is-done' : '') + '"></span>';
          })
          .join('') +
        '</div>' +
        '<div class="post-head" style="margin-top:10px">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
        '<span class="avatar" style="background:' +
        acct.bg +
        '">' +
        esc(acct.initials) +
        '</span>' +
        '<div><div style="font-size:13px;font-weight:700">' +
        esc(acct.name) +
        ' · ' +
        esc(acct.accountType) +
        '</div><div style="font-size:11px;opacity:0.8">Demo story · ' +
        esc(slide.category) +
        '</div></div></div>' +
        '<button class="back-btn" id="story-close" type="button" aria-label="Close story">✕</button>' +
        '</div></div>' +
        '<div class="story-stage">' +
        '<button class="story-tap-prev" id="story-tap-prev" type="button" aria-label="Previous story"></button>' +
        '<div style="font-size:56px">' +
        slide.emoji +
        '</div>' +
        '<h2 style="margin:0;font-size:22px;line-height:1.25">' +
        esc(slide.headline) +
        '</h2>' +
        '<p style="margin:0;font-size:14px;opacity:0.9;line-height:1.45">' +
        esc(slide.caption) +
        '</p>' +
        '<button class="story-tap-next" id="story-tap-next" type="button" aria-label="Next story"></button>' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' +
        (sProd
          ? '<button class="product-chip" id="story-open-product" data-prod="' +
            esc(sProd.id) +
            '" type="button"><div class="product-chip-top"><span>' +
            esc(sProd.kind) +
            '</span><span>' +
            esc(sProd.price) +
            '</span></div><div class="product-chip-title">' +
            esc(sProd.title) +
            '</div><div class="product-chip-sub">' +
            esc(sProd.partner) +
            ' · View details →</div></button>'
          : '') +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
        '<button class="btn-ghost" id="story-prev-btn" type="button">‹ Previous</button>' +
        '<button class="btn-ghost" id="story-next-btn" type="button">Next ›</button>' +
        '</div></div></div>';
      wireStoryEvents();
      return;
    }

    if (!state.modal) {
      modalRoot.innerHTML = '';
      return;
    }
    if (state.modal.type === 'reel-comments') {
      var targetReel = state.reels.find(function (r) { return r.id === state.modal.id; });
      if (!targetReel) {
        modalRoot.innerHTML = '';
        return;
      }
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet">' +
        '<div class="post-head"><strong>Community notes (' +
        targetReel.comments.length +
        ')</strong><button class="back-btn" id="close-modal" type="button">Done</button></div>' +
        '<p class="post-caption" style="margin:0">' +
        esc(targetReel.title) +
        '</p>' +
        (targetReel.comments.length
          ? targetReel.comments
              .map(function (c) {
                return (
                  '<div class="card" style="padding:10px 12px;gap:3px"><strong style="font-size:12px">' +
                  esc(c.author) +
                  ' · ' +
                  esc(c.timeAgo || 'Just now') +
                  '</strong><span style="font-size:13px;color:var(--text-secondary)">' +
                  esc(c.text) +
                  '</span></div>'
                );
              })
              .join('')
          : '<p class="post-caption">Be the first to share a note on this discovery.</p>') +
        '<div style="display:flex;gap:8px;padding-top:4px"><input class="input-field" id="reel-comment-draft" placeholder="Add a community note..." /><button class="btn-primary" id="btn-post-reel-comment" style="width:auto;padding:10px 14px" type="button">Post</button></div>' +
        '</div></div>';
      return;
    }
    if (state.modal.type === 'options') {
      var targetPost = state.posts.find(function (p) { return p.id === state.modal.id; });
      if (!targetPost) {
        modalRoot.innerHTML = '';
        return;
      }
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet">' +
        '<div class="post-head"><strong>Discovery options</strong><button class="back-btn" id="close-modal" type="button">Close</button></div>' +
        '<button class="card" style="text-align:left;cursor:pointer;font-family:inherit;background:var(--bg-indigo-soft)" id="opt-see-more" type="button"><strong style="color:var(--text-indigo)">✦ See more like this (' +
        esc(targetPost.category) +
        ')</strong><span style="font-size:12px;color:var(--text-secondary)">Prioritize similar discoveries in your Home feed</span></button>' +
        '<button class="card" style="text-align:left;cursor:pointer;font-family:inherit" id="opt-share" type="button"><strong>↗ Share discovery (demo link)</strong></button>' +
        '<button class="card" style="text-align:left;cursor:pointer;font-family:inherit" id="opt-not-interested" type="button"><strong>✕ Not interested</strong><span style="font-size:12px;color:var(--text-secondary)">Show fewer recommendations like this</span></button>' +
        '<button class="card" style="text-align:left;cursor:pointer;font-family:inherit;background:var(--bg-coral-soft)" id="opt-hide" type="button"><strong style="color:var(--text-coral)">Hide post</strong></button>' +
        '</div></div>';
      return;
    }
    if (state.modal.type === 'edit-profile') {
      var editMe = PROFILES.u_maya;
      var editDraft = state.editProfileDraft || {
        accountType: editMe.accountType || 'Creator',
        bg: editMe.bg,
      };
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet edit-profile-sheet">' +
        '<div class="post-head"><div><strong>Edit profile</strong><div class="edit-profile-helper">Demo account details stay in this browser.</div></div><button class="back-btn" id="close-modal" type="button">Cancel</button></div>' +
        '<div class="edit-avatar-row"><span class="profile-avatar-ring is-edit" id="edit-profile-preview" style="background:' +
        editDraft.bg +
        '"><img class="profile-avatar-img" src="avatar-maya.png" alt="Demo profile image" /></span><div class="edit-avatar-copy"><span class="edit-field-label">Profile accent</span><div class="edit-swatch-row">' +
        PROFILE_ACCENT_OPTIONS.map(function (accent) {
          var active = accent === editDraft.bg;
          return (
            '<button class="edit-swatch' +
            (active ? ' is-active' : '') +
            '" data-edit-accent="' +
            accent +
            '" type="button" aria-label="Use accent ' +
            accent +
            '" style="background:' +
            accent +
            '"></button>'
          );
        }).join('') +
        '</div><span class="edit-avatar-hint">Demo image placeholder</span></div></div>' +
        '<label class="edit-field-label" for="edit-prof-name">Name</label>' +
        '<input class="input-field" id="edit-prof-name" value="' +
        esc(editMe.name) +
        '" placeholder="Display name" autocomplete="off" />' +
        '<label class="edit-field-label" for="edit-prof-username">Username</label>' +
        '<input class="input-field" id="edit-prof-username" value="' +
        esc(editMe.username) +
        '" placeholder="username" autocomplete="off" autocapitalize="none" />' +
        '<label class="edit-field-label" for="edit-prof-bio">Short bio</label>' +
        '<textarea class="textarea-field" id="edit-prof-bio" rows="3" placeholder="What do you like to discover and share?">' +
        esc(editMe.bio) +
        '</textarea>' +
        '<span class="edit-field-label">Account type</span>' +
        '<div class="edit-account-row">' +
        ACCOUNT_TYPE_OPTIONS.map(function (type) {
          var active = type === editDraft.accountType;
          return (
            '<button class="edit-account-chip' +
            (active ? ' is-active' : '') +
            '" data-edit-account-type="' +
            type +
            '" type="button" aria-pressed="' +
            (active ? 'true' : 'false') +
            '">' +
            type +
            '</button>'
          );
        }).join('') +
        '</div>' +
        '<div class="edit-profile-error" id="edit-profile-error" role="alert" hidden></div>' +
        '<button class="btn-primary" id="btn-save-profile" type="button">Save profile</button>' +
        '</div></div>';
      return;
    }
    if (state.modal.type === 'save') {
      var saveItemId = state.modal.id;
      var saveItem = resolveSavedItem(saveItemId);
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet">' +
        '<div class="post-head"><strong>Save to collections</strong><button class="back-btn" id="close-modal" type="button">Done</button></div>' +
        (saveItem
          ? '<p class="saved-modal-item-title">' +
            esc(saveItem.title) +
            '</p><p class="saved-modal-helper">' +
            esc(saveItem.typeLabel) +
            ' · ' +
            esc(saveItem.subtitle) +
            '</p>'
          : '') +
        '<p class="saved-modal-helper">Add this item to one or more collections. Tap a saved collection to remove it.</p>' +
        '<div class="saved-modal-create"><input class="input-field" id="save-new-col-name" placeholder="New collection name..." /><button class="btn-secondary" id="btn-save-new-col" type="button" style="width:auto">Add</button></div>' +
        (state.collections.length === 0
          ? '<p class="saved-modal-helper">No collections yet — create one above to save this item.</p>'
          : state.collections
              .map(function (col) {
                var has = col.items.indexOf(saveItemId) !== -1;
                return (
                  '<button class="saved-modal-row' +
                  (has ? ' is-saved' : '') +
                  '" data-toggle-col="' +
                  esc(col.id) +
                  '" type="button"><span class="saved-modal-row-text"><strong>' +
                  esc(col.name) +
                  '</strong><span>' +
                  formatSavedCount(col.items.length) +
                  '</span></span><span class="saved-modal-row-state">' +
                  (has ? '✓ Saved' : '+ Save') +
                  '</span></button>'
                );
              })
              .join('')) +
        '</div></div>';
    } else if (state.modal.type === 'rename-collection') {
      var renameTarget = findCollection(state.modal.id);
      if (!renameTarget) {
        modalRoot.innerHTML = '';
        return;
      }
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet">' +
        '<div class="post-head"><strong>Rename collection</strong><button class="back-btn" id="close-modal" type="button">Cancel</button></div>' +
        '<p class="saved-modal-helper">Pick a name that makes these saved items easy to find.</p>' +
        '<input class="input-field" id="rename-col-input" value="' +
        esc(renameTarget.name) +
        '" placeholder="Collection name..." />' +
        '<button class="btn-primary" id="btn-save-rename-col" type="button">Save name</button>' +
        '</div></div>';
    } else if (state.modal.type === 'report') {
      modalRoot.innerHTML =
        '<div class="modal-scrim" id="modal-scrim"><div class="modal-sheet">' +
        (state.reportRef
          ? '<div class="disclosure-label" style="color:var(--text-success)">REPORT RECEIVED</div><strong>Thank you for helping keep KURIVA trustworthy.</strong><p class="post-caption">Reference ' +
            esc(state.reportRef) +
            ' · ' +
            esc(state.reportReason) +
            '</p><button class="btn-primary" id="close-modal" type="button">Back to listing</button>'
          : '<div class="post-head"><strong>Report listing</strong><button class="back-btn" id="close-modal" type="button">Cancel</button></div>' +
            [
              'Missing or unclear affiliate disclosure',
              'Misleading product or pricing details',
              'Broken or suspicious external link',
              'Spam or repetitive promotion',
            ]
              .map(function (r) {
                return (
                  '<button class="card" style="text-align:left;cursor:pointer;font-family:inherit;border-color:' +
                  (state.reportReason === r ? 'var(--coral)' : 'var(--border-subtle)') +
                  '" data-reason="' +
                  esc(r) +
                  '" type="button">' +
                  esc(r) +
                  '</button>'
                );
              })
              .join('') +
            '<button class="btn-primary" id="submit-report" type="button">Submit Report</button>') +
        '</div></div>';
    }
  }

  function stepStory(delta) {
    if (!state.storyViewer) return;
    var aIdx = state.storyViewer.accountIdx;
    var sIdx = state.storyViewer.slideIdx;
    var acct = STORIES[aIdx];
    if (delta > 0) {
      if (sIdx + 1 < acct.slides.length) {
        state.storyViewer.slideIdx += 1;
      } else if (aIdx + 1 < STORIES.length) {
        state.storyViewer = { accountIdx: aIdx + 1, slideIdx: 0 };
      } else {
        state.storyViewer = null;
      }
    } else {
      if (sIdx > 0) {
        state.storyViewer.slideIdx -= 1;
      } else if (aIdx > 0) {
        var prevAcct = STORIES[aIdx - 1];
        state.storyViewer = { accountIdx: aIdx - 1, slideIdx: prevAcct.slides.length - 1 };
      }
    }
    render();
  }

  function wireStoryEvents() {
    var closeEl = document.getElementById('story-close');
    if (closeEl) {
      closeEl.addEventListener('click', function () {
        state.storyViewer = null;
        render();
      });
    }
    ['story-tap-prev', 'story-prev-btn'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { stepStory(-1); });
    });
    ['story-tap-next', 'story-next-btn'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () { stepStory(1); });
    });
    var prodEl = document.getElementById('story-open-product');
    if (prodEl) {
      prodEl.addEventListener('click', function () {
        var pid = prodEl.getAttribute('data-prod');
        state.storyViewer = null;
        navigate('product:' + pid);
      });
    }
  }

  function showToast(msg) {
    state.toast = msg;
    render();
    setTimeout(function () {
      state.toast = null;
      render();
    }, 2200);
  }

  function wireEvents() {
    viewport.querySelectorAll('[data-open-reel-comments]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.modal = { type: 'reel-comments', id: el.getAttribute('data-open-reel-comments') };
        renderModal();
        wireModalEvents();
      });
    });
    viewport.querySelectorAll('[data-open-story]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.storyViewer = {
          accountIdx: Number(el.getAttribute('data-open-story')) || 0,
          slideIdx: 0,
        };
        render();
      });
    });
    viewport.querySelectorAll('[data-share-post]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.sharedPostId = el.getAttribute('data-share-post');
        showToast('Demo discovery link copied');
        setTimeout(function () {
          state.sharedPostId = null;
          render();
        }, 1600);
      });
    });
    viewport.querySelectorAll('[data-open-options]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.modal = { type: 'options', id: el.getAttribute('data-open-options') };
        renderModal();
        wireModalEvents();
      });
    });
    var clearBoost = document.getElementById('btn-clear-boost');
    if (clearBoost) {
      clearBoost.addEventListener('click', function () {
        state.boostedCategory = null;
        render();
      });
    }
    viewport.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () {
        navigate(el.getAttribute('data-nav'));
      });
    });
    viewport.querySelectorAll('[data-back]').forEach(function (el) {
      el.addEventListener('click', goBack);
    });
    viewport.querySelectorAll('[data-filter]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.feedFilter = el.getAttribute('data-filter');
        render();
      });
    });
    viewport.querySelectorAll('[data-like]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-like');
        var post = state.posts.find(function (p) { return p.id === id; });
        if (!post) return;
        state.liked[id] = !state.liked[id];
        post.likes += state.liked[id] ? 1 : -1;
        render();
      });
    });
    viewport.querySelectorAll('[data-open-save]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.modal = { type: 'save', id: el.getAttribute('data-open-save') };
        renderModal();
        wireModalEvents();
      });
    });
    viewport.querySelectorAll('[data-rename-col]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.modal = { type: 'rename-collection', id: el.getAttribute('data-rename-col') };
        renderModal();
        wireModalEvents();
      });
    });
    viewport.querySelectorAll('[data-unsave-item]').forEach(function (el) {
      el.addEventListener('click', function () {
        var itemId = el.getAttribute('data-unsave-item');
        var item = resolveSavedItem(itemId);
        unsaveItem(itemId);
        showToast('Removed “' + (item ? item.title : 'item') + '” from Saved');
      });
    });
    viewport.querySelectorAll('[data-remove-from-col]').forEach(function (el) {
      el.addEventListener('click', function () {
        var itemId = el.getAttribute('data-remove-from-col');
        var colId = el.getAttribute('data-col-id');
        var col = findCollection(colId);
        toggleItemInCollection(itemId, colId);
        showToast('Removed from ' + (col ? col.name : 'collection'));
      });
    });
    viewport.querySelectorAll('[data-add-to-col]').forEach(function (el) {
      el.addEventListener('click', function () {
        var itemId = el.getAttribute('data-add-to-col');
        var colId = el.getAttribute('data-col-id');
        var col = findCollection(colId);
        toggleItemInCollection(itemId, colId);
        showToast('Added to ' + (col ? col.name : 'collection'));
      });
    });
    viewport.querySelectorAll('[data-open-report]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.reportRef = null;
        state.modal = { type: 'report', id: el.getAttribute('data-open-report') };
        renderModal();
        wireModalEvents();
      });
    });

    var editProfileBtn = document.getElementById('btn-edit-profile');
    if (editProfileBtn) {
      editProfileBtn.addEventListener('click', function () {
        var me = PROFILES.u_maya;
        state.editProfileDraft = {
          accountType: me.accountType || 'Creator',
          bg: me.bg,
        };
        state.modal = { type: 'edit-profile' };
        renderModal();
        wireModalEvents();
      });
    }

    viewport.querySelectorAll('[data-profile-tab]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.profileTab = el.getAttribute('data-profile-tab') === 'reels' ? 'reels' : 'posts';
        render();
      });
    });

    var searchEl = document.getElementById('explore-search');
    if (searchEl) {
      searchEl.addEventListener('input', function (e) {
        state.searchQuery = e.target.value;
        render();
        var next = document.getElementById('explore-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }
    viewport.querySelectorAll('[data-search-tag]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.searchQuery = el.getAttribute('data-search-tag');
        render();
      });
    });
    viewport.querySelectorAll('[data-clear-search]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.searchQuery = '';
        render();
        var next = document.getElementById('explore-search');
        if (next) next.focus();
      });
    });

    var createPreviewEl = document.getElementById('create-preview');
    var refreshCreatePreview = function () {
      if (createPreviewEl) {
        createPreviewEl.innerHTML = renderCreatePreview(state.createDraft);
      }
      var errEl = document.getElementById('create-error');
      if (errEl) {
        state.createDraft.error = '';
        errEl.textContent = '';
        errEl.hidden = true;
      }
    };
    var createTextBindings = [
      ['create-title', 'title'],
      ['create-caption', 'caption'],
      ['create-location', 'location'],
      ['create-partner-name', 'partnerName'],
      ['create-partner-detail', 'partnerDetail'],
      ['create-partner-link', 'partnerLink'],
    ];
    createTextBindings.forEach(function (pair) {
      var inputEl = document.getElementById(pair[0]);
      if (inputEl) {
        inputEl.addEventListener('input', function (e) {
          state.createDraft[pair[1]] = e.target.value;
          refreshCreatePreview();
        });
      }
    });
    var uploadTile = viewport.querySelector('[data-create-upload]');
    if (uploadTile) {
      uploadTile.addEventListener('click', function () {
        state.createDraft.uploaded = true;
        state.createDraft.mediaId = 'upload';
        state.createDraft.error = '';
        render();
      });
    }
    viewport.querySelectorAll('[data-create-media]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.createDraft.uploaded = false;
        state.createDraft.mediaId = el.getAttribute('data-create-media');
        state.createDraft.error = '';
        render();
      });
    });
    viewport.querySelectorAll('[data-create-cat]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.createDraft.category = el.getAttribute('data-create-cat');
        state.createDraft.error = '';
        render();
      });
    });
    viewport.querySelectorAll('[data-create-kind]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.createDraft.kind = el.getAttribute('data-create-kind');
        state.createDraft.error = '';
        render();
      });
    });
    var pubBtn = document.getElementById('btn-publish');
    if (pubBtn) {
      pubBtn.addEventListener('click', function () {
        var draftNow = state.createDraft;
        var titleInput = document.getElementById('create-title');
        var captionInput = document.getElementById('create-caption');
        var locationInput = document.getElementById('create-location');
        var partnerNameInput = document.getElementById('create-partner-name');
        var partnerDetailInput = document.getElementById('create-partner-detail');
        var partnerLinkInput = document.getElementById('create-partner-link');
        if (titleInput) draftNow.title = titleInput.value;
        if (captionInput) draftNow.caption = captionInput.value;
        if (locationInput) draftNow.location = locationInput.value;
        if (partnerNameInput) draftNow.partnerName = partnerNameInput.value;
        if (partnerDetailInput) draftNow.partnerDetail = partnerDetailInput.value;
        if (partnerLinkInput) draftNow.partnerLink = partnerLinkInput.value;

        var mediaNow = getCreateMedia(draftNow);
        var t = draftNow.title.trim();
        var c = draftNow.caption.trim();
        if (!mediaNow) {
          draftNow.error = 'Choose a demo media tile or use the upload placeholder.';
          render();
          return;
        }
        if (!t || !c) {
          draftNow.error = 'Please enter both a title and a description.';
          render();
          return;
        }
        var kindNow = getCreateKind(draftNow.kind);
        state.posts.unshift({
          id: 'post_' + Date.now(),
          authorId: 'u_maya',
          kind: kindNow.label,
          title: t,
          caption: c,
          category: draftNow.category,
          location: draftNow.location.trim() || 'Local Prototype',
          productId: null,
          likes: 1,
          emoji: mediaNow.emoji,
          timeAgo: 'Just now',
          comments: [],
          mediaLabel: mediaNow.label,
          partnerName: draftNow.partnerName.trim() || undefined,
          partnerDetail: draftNow.partnerDetail.trim() || undefined,
          partnerLink: draftNow.partnerLink.trim() || undefined,
        });
        state.createDraft = defaultCreateDraft();
        state.feedFilter = 'all';
        navigate('home', false);
        showToast('Demo discovery published to Home');
      });
    }

    viewport.querySelectorAll('[data-like-reel]').forEach(function (el) {
      el.addEventListener('click', function () {
        var id = el.getAttribute('data-like-reel');
        var reel = state.reels.find(function (r) { return r.id === id; });
        if (!reel) return;
        state.likedReels[id] = !state.likedReels[id];
        reel.likes += state.likedReels[id] ? 1 : -1;
        render();
      });
    });

    viewport.querySelectorAll('[data-share-reel]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.sharedReelId = el.getAttribute('data-share-reel');
        render();
        setTimeout(function () {
          state.sharedReelId = null;
          render();
        }, 1600);
      });
    });

    var msgSearchEl = document.getElementById('msg-search');
    if (msgSearchEl) {
      msgSearchEl.addEventListener('input', function (e) {
        state.threadSearch = e.target.value;
        render();
        var next = document.getElementById('msg-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }
    viewport.querySelectorAll('[data-clear-thread-search]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.threadSearch = '';
        render();
        var next = document.getElementById('msg-search');
        if (next) next.focus();
      });
    });

    viewport.querySelectorAll('[data-open-thread]').forEach(function (el) {
      el.addEventListener('click', function () {
        var tid = el.getAttribute('data-open-thread');
        var thread = state.messages.find(function (m) { return m.id === tid; });
        if (thread) thread.unread = false;
        state.activeThreadId = tid;
        render();
        var chat = document.getElementById('messages-chat-scroll');
        if (chat) chat.scrollTop = chat.scrollHeight;
      });
    });

    var backInboxBtn = document.getElementById('btn-back-inbox');
    if (backInboxBtn) {
      backInboxBtn.addEventListener('click', function () {
        state.activeThreadId = null;
        render();
      });
    }

    var sendMsgBtn = document.getElementById('btn-send-msg');
    var sendMsgDraft = function () {
      var draftEl = document.getElementById('msg-draft');
      var txt = (draftEl && draftEl.value ? draftEl.value : '').trim();
      if (!txt) return;
      var thread = state.messages.find(function (m) { return m.id === state.activeThreadId; });
      if (!thread) return;
      thread.lastMessage = txt;
      thread.timeAgo = 'Just now';
      thread.messages.push({ sender: 'me', text: txt, timeAgo: 'Just now' });
      render();
      var chat = document.getElementById('messages-chat-scroll');
      if (chat) chat.scrollTop = chat.scrollHeight;
      var nextDraft = document.getElementById('msg-draft');
      if (nextDraft) nextDraft.focus();
    };
    if (sendMsgBtn) {
      sendMsgBtn.addEventListener('click', sendMsgDraft);
    }
    var msgDraftEl = document.getElementById('msg-draft');
    if (msgDraftEl) {
      msgDraftEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendMsgDraft();
        }
      });
    }
    var initialChat = document.getElementById('messages-chat-scroll');
    if (initialChat) initialChat.scrollTop = initialChat.scrollHeight;

    var addColBtn = document.getElementById('btn-add-col');
    if (addColBtn) {
      var addNewCollection = function () {
        var input = document.getElementById('new-col-name');
        var val = (input && input.value ? input.value : '').trim();
        if (!val) return;
        createCollection(val);
        showToast('Created collection “' + val + '”');
      };
      addColBtn.addEventListener('click', addNewCollection);
      var newColInput = document.getElementById('new-col-name');
      if (newColInput) {
        newColInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            addNewCollection();
          }
        });
      }
    }

    var innerTheme = document.getElementById('inner-theme-toggle');
    if (innerTheme) {
      innerTheme.addEventListener('click', function () {
        state.dark = !state.dark;
        render();
      });
    }
    var settingsTheme = document.getElementById('settings-theme-toggle');
    if (settingsTheme) {
      settingsTheme.addEventListener('click', function () {
        state.dark = !state.dark;
        render();
      });
    }
  }

  function wireModalEvents() {
    var closeBtn = document.getElementById('close-modal');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        state.modal = null;
        render();
      });
    }
    var scrim = document.getElementById('modal-scrim');
    if (scrim) {
      scrim.addEventListener('click', function (e) {
        if (e.target === scrim) {
          state.modal = null;
          render();
        }
      });
    }
    modalRoot.querySelectorAll('[data-toggle-col]').forEach(function (el) {
      el.addEventListener('click', function () {
        var cid = el.getAttribute('data-toggle-col');
        var pid = state.modal.id;
        toggleItemInCollection(pid, cid);
        render();
      });
    });
    var saveNewColBtn = document.getElementById('btn-save-new-col');
    if (saveNewColBtn) {
      var createCollectionFromModal = function () {
        var input = document.getElementById('save-new-col-name');
        var val = (input && input.value ? input.value : '').trim();
        if (!val || !state.modal || state.modal.type !== 'save') return;
        createCollection(val, state.modal.id);
        render();
      };
      saveNewColBtn.addEventListener('click', createCollectionFromModal);
      var saveNewColInput = document.getElementById('save-new-col-name');
      if (saveNewColInput) {
        saveNewColInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            createCollectionFromModal();
          }
        });
      }
    }
    var renameSaveBtn = document.getElementById('btn-save-rename-col');
    if (renameSaveBtn) {
      var saveRenamedCollection = function () {
        var input = document.getElementById('rename-col-input');
        var val = (input && input.value ? input.value : '').trim();
        if (!val || !state.modal || state.modal.type !== 'rename-collection') return;
        if (renameCollection(state.modal.id, val)) {
          state.modal = null;
          showToast('Renamed collection to “' + val + '”');
        }
      };
      renameSaveBtn.addEventListener('click', saveRenamedCollection);
      var renameInput = document.getElementById('rename-col-input');
      if (renameInput) {
        renameInput.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            saveRenamedCollection();
          }
        });
      }
    }
    modalRoot.querySelectorAll('[data-reason]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.reportReason = el.getAttribute('data-reason');
        renderModal();
        wireModalEvents();
      });
    });
    var submitReport = document.getElementById('submit-report');
    if (submitReport) {
      submitReport.addEventListener('click', function () {
        state.reportRef = 'KRV-' + Math.floor(1000 + Math.random() * 9000);
        renderModal();
        wireModalEvents();
      });
    }
    var optSeeMore = document.getElementById('opt-see-more');
    if (optSeeMore) {
      optSeeMore.addEventListener('click', function () {
        var post = state.posts.find(function (p) { return p.id === state.modal.id; });
        state.modal = null;
        if (post) {
          state.boostedCategory = post.category;
          showToast('Prioritizing ' + post.category + ' discoveries');
        }
      });
    }
    var optShare = document.getElementById('opt-share');
    if (optShare) {
      optShare.addEventListener('click', function () {
        state.sharedPostId = state.modal.id;
        state.modal = null;
        showToast('Demo discovery link copied');
      });
    }
    var optNotInt = document.getElementById('opt-not-interested');
    if (optNotInt) {
      optNotInt.addEventListener('click', function () {
        var post = state.posts.find(function (p) { return p.id === state.modal.id; });
        if (post) {
          state.hiddenPosts[post.id] = true;
          if (state.boostedCategory === post.category) state.boostedCategory = null;
        }
        state.modal = null;
        showToast('Got it — showing fewer like this');
      });
    }
    var postReelComment = document.getElementById('btn-post-reel-comment');
    if (postReelComment) {
      postReelComment.addEventListener('click', function () {
        var draftEl = document.getElementById('reel-comment-draft');
        var txt = (draftEl && draftEl.value ? draftEl.value : '').trim();
        if (!txt) return;
        var reel = state.reels.find(function (r) { return r.id === state.modal.id; });
        if (!reel) return;
        reel.comments.push({ author: 'Maya Lin', text: txt, timeAgo: 'Just now' });
        render();
      });
    }
    var optHide = document.getElementById('opt-hide');
    if (optHide) {
      optHide.addEventListener('click', function () {
        state.hiddenPosts[state.modal.id] = true;
        state.modal = null;
        showToast('Post hidden from your Home feed');
      });
    }

    modalRoot.querySelectorAll('[data-edit-accent]').forEach(function (el) {
      el.addEventListener('click', function () {
        var accent = el.getAttribute('data-edit-accent');
        if (!state.editProfileDraft) state.editProfileDraft = {};
        state.editProfileDraft.bg = accent;
        renderModal();
        wireModalEvents();
      });
    });
    modalRoot.querySelectorAll('[data-edit-account-type]').forEach(function (el) {
      el.addEventListener('click', function () {
        var type = el.getAttribute('data-edit-account-type');
        if (!state.editProfileDraft) state.editProfileDraft = {};
        state.editProfileDraft.accountType = type;
        renderModal();
        wireModalEvents();
      });
    });
    var saveProfileBtn = document.getElementById('btn-save-profile');
    if (saveProfileBtn) {
      saveProfileBtn.addEventListener('click', function () {
        var me = PROFILES.u_maya;
        var nameInput = document.getElementById('edit-prof-name');
        var usernameInput = document.getElementById('edit-prof-username');
        var bioInput = document.getElementById('edit-prof-bio');
        var errorEl = document.getElementById('edit-profile-error');
        if (!nameInput || !usernameInput || !bioInput || !errorEl) return;
        var name = nameInput.value.trim();
        var username = usernameInput.value.replace(/^@/, '').trim();
        var bio = bioInput.value.trim();
        if (!name || !username) {
          errorEl.textContent = 'Add a display name and username to save your profile.';
          errorEl.hidden = false;
          return;
        }
        if (!state.editProfileDraft) state.editProfileDraft = {};
        me.name = name;
        me.username = username;
        me.bio = bio;
        me.accountType = state.editProfileDraft.accountType || me.accountType;
        me.bg = state.editProfileDraft.bg || me.bg;
        me.initials = profileInitials(name);
        state.modal = null;
        state.editProfileDraft = null;
        persistProfile();
        showToast('Profile updated');
        render();
      });
    }
  }

  document.getElementById('btn-theme').addEventListener('click', function () {
    state.dark = !state.dark;
    render();
  });
  document.getElementById('btn-reset').addEventListener('click', function () {
    state.history = [];
    state.feedFilter = 'all';
    state.searchQuery = '';
    state.collections = cloneDefaultCollections();
    persistCollections();
    PROFILES.u_maya = cloneDefaultProfile();
    persistProfile();
    state.modal = null;
    state.toast = null;
    state.createDraft = defaultCreateDraft();
    state.threadSearch = '';
    state.profileTab = 'posts';
    navigate('home', false);
  });
  document.querySelectorAll('[data-jump]').forEach(function (el) {
    el.addEventListener('click', function () {
      navigate(el.getAttribute('data-jump'));
    });
  });

  render();
})();
