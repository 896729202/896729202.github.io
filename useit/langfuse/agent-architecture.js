(()=>{
const root=document.getElementById('useit-product-flow');
const el=id=>root.querySelector('#uf-'+id);
const cats={'phone-case':'手机壳','merchandise':'谷子 / 周边','card':'卡片','lenticular-card':'光栅闪卡','packaging':'包装盒','fridge-magnet':'亚克力冰箱贴','coaster':'杯垫','paper-relief':'多层纸浮雕','origami':'折纸','image-poster':'海报','event-material':'活动物料','canvas-bag':'帆布袋','canvas-art':'帆布装饰画','square-cushion':'方形抱枕','shaped-cushion':'异形抱枕','photo-doll':'老鼠干玩偶','document':'文档','ppt':'演示文稿'};
const statusName={stable:'正式',beta:'测试',planned:'规划中'};
// Frozen catalog snapshot. Fields are source category, product, title, status, surfaces,
// sizing, units, target category, target product, routing level, workflow, host hooks.
const records=[
["ppt","custom","演示文稿","beta","幻灯片","可调","px","ppt","custom","品类入口","ppt",0],
["ppt","16-9","16:9 宽屏（已并入「演示文稿」）","beta","幻灯片","固定","px","ppt","custom","品类入口","ppt",0],
["ppt","4-3","4:3 标准（已并入「演示文稿」）","beta","幻灯片","固定","px","ppt","custom","品类入口","ppt",0],
["document","custom","打印文档","beta","页面","可调","mm","document","custom","品类入口","document",0],
["document","a4-portrait","A4 竖版（已并入「打印文档」）","beta","页面","固定","mm","document","custom","品类入口","document",0],
["document","a4-landscape","A4 横版（已并入「打印文档」）","beta","页面","固定","mm","document","custom","品类入口","document",0],
["document","letter-portrait","Letter 竖版（已并入「打印文档」）","beta","页面","固定","mm","document","custom","品类入口","document",0],
["document","screen-document","屏幕文档","beta","页面","固定","px","document","screen-document","品类入口","document",0],
["image-poster","custom","海报","beta","画面","可调","mm","image-poster","custom","品类入口","image-poster",0],
["image-poster","a2-portrait","A2 竖版（已并入「海报」）","beta","画面","固定","mm","image-poster","custom","品类入口","image-poster",0],
["image-poster","a2-landscape","A2 横版（已并入「海报」）","beta","画面","固定","mm","image-poster","custom","品类入口","image-poster",0],
["image-poster","a1-portrait","A1 竖版（已并入「海报」）","beta","画面","固定","mm","image-poster","custom","品类入口","image-poster",0],
["image-poster","a3-portrait","A3 竖版（已并入「海报」）","beta","画面","固定","mm","image-poster","custom","品类入口","image-poster",0],
["image-poster","digital-poster","数字海报","beta","画面","可调","px","image-poster","custom","品类入口","image-poster",0],
["event-material","em-001","常规桁架（已并入「桁架背景画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","truss-backdrop","背景墙画面","planned","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-002","异形架（已并入「背景墙画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-003","雷亚架（已并入「桁架背景画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-004","truss架（已并入「桁架背景画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-005","门式脚手架（已并入「桁架背景画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-006","门型展架","planned","画面","可调","mm","event-material","em-006","品类入口","event-material",0],
["event-material","em-007","快展展架（已并入「门型展架」）","beta","画面","可调","mm","event-material","em-006","品类入口","event-material",0],
["event-material","em-008","德式展架（已并入「门型展架」）","beta","画面","可调","mm","event-material","em-006","品类入口","event-material",0],
["event-material","em-009","挂画架","planned","画面","可调","mm","event-material","em-009","品类入口","event-material",0],
["event-material","em-010","韩式X架","planned","画面","可调","mm","event-material","em-010","品类入口","event-material",0],
["event-material","em-011","桌面X架","planned","画面","可调","mm","event-material","em-011","品类入口","event-material",0],
["event-material","em-012","拉网展架（已并入「背景墙画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-013","易拉宝","planned","画面","可调","mm","event-material","em-013","品类入口","event-material",0],
["event-material","em-014","L展架","planned","画面","可调","mm","event-material","em-014","品类入口","event-material",0],
["event-material","em-015","H展架","planned","画面","可调","mm","event-material","em-015","品类入口","event-material",0],
["event-material","em-016","折叠屏风","planned","画面","可调","mm","event-material","em-016","品类入口","event-material",0],
["event-material","em-017","海报架","planned","画面","可调","mm","event-material","em-017","品类入口","event-material",0],
["event-material","em-018","木质画架","planned","画面","可调","mm","event-material","em-018","品类入口","event-material",0],
["event-material","em-019","人像立牌支撑","planned","画面","可调","mm","event-material","em-019","品类入口","event-material",0],
["event-material","em-020","快幕秀弧形（已并入「背景墙画面」）","beta","画面","可调","mm","event-material","truss-backdrop","品类入口","event-material",0],
["event-material","em-021","快幕秀立得宝","planned","画面","可调","mm","event-material","em-021","品类入口","event-material",0],
["event-material","em-022","报刊架","beta","画面","固定","mm","event-material","em-022","品类入口","event-material",0],
["event-material","em-023","铝合金促销台","planned","画面","可调","mm","event-material","em-023","品类入口","event-material",0],
["event-material","em-034","不干胶（已移到「谷子 / 周边」）","beta","画面","可调","mm","merchandise","die-cut-sticker","品类入口","merchandise",0],
["event-material","em-038","彩页","planned","画面","可调","mm","event-material","em-038","品类入口","event-material",0],
["event-material","em-039","封套（已移到「包装盒」）","beta","画面","固定","mm","packaging","presentation-folder","品类入口","packaging",0],
["event-material","em-040","画册","planned","画面","可调","mm","event-material","em-040","品类入口","event-material",0],
["event-material","em-041","手提袋（已移到「包装盒」）","beta","画面","可调","mm","packaging","paper-bag","品类入口","packaging",0],
["event-material","em-042","台历","planned","画面","可调","mm","event-material","em-042","品类入口","event-material",0],
["event-material","em-043","挂历","planned","画面","可调","mm","event-material","em-043","品类入口","event-material",0],
["event-material","em-045","广告纸杯（已移到「包装盒」）","beta","画面","可调","mm","packaging","paper-cup","品类入口","packaging",0],
["event-material","em-095","超薄灯箱（已并入「灯箱画面」）","beta","画面","可调","mm","event-material","lightbox","品类入口","event-material",0],
["event-material","lightbox","灯箱画面","planned","画面","可调","mm","event-material","lightbox","品类入口","event-material",0],
["event-material","em-096","水晶灯箱（已并入「灯箱画面」）","beta","画面","可调","mm","event-material","lightbox","品类入口","event-material",0],
["event-material","em-097","亚克力吸塑灯箱（已并入「灯箱画面」）","beta","画面","可调","mm","event-material","lightbox","品类入口","event-material",0],
["event-material","em-098","LED灯箱（已并入「灯箱画面」）","beta","画面","可调","mm","event-material","lightbox","品类入口","event-material",0],
["event-material","em-099","导向牌","planned","画面","可调","mm","event-material","em-099","品类入口","event-material",0],
["event-material","em-100","桌签（台卡）","planned","画面","可调","mm","event-material","em-100","品类入口","event-material",0],
["event-material","em-101","门牌标牌","planned","画面","可调","mm","event-material","em-101","品类入口","event-material",0],
["event-material","em-102","腐蚀牌（已并入「门牌标牌」）","beta","画面","可调","mm","event-material","em-101","品类入口","event-material",0],
["event-material","em-103","荣誉证书","planned","画面","可调","mm","event-material","em-103","品类入口","event-material",0],
["event-material","em-104","工作证","planned","画面","可调","mm","event-material","em-104","品类入口","event-material",0],
["event-material","em-107","锦旗","planned","画面","可调","mm","event-material","em-107","品类入口","event-material",0],
["event-material","channel-letters","立体字 / 发光字","planned","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-108","芙蓉字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-109","包边字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-110","冲孔字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-111","吸塑字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-112","pvc字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-113","霓虹灯字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-114","水晶字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-115","不锈钢字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-116","立体字（烤漆字）（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-117","亚克力发光字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-118","发光字（已并入「立体字 / 发光字」）","beta","画面","可调","mm","event-material","channel-letters","品类入口","event-material",0],
["event-material","em-119","水牌","planned","画面","可调","mm","event-material","em-119","品类入口","event-material",0],
["event-material","em-120","道旗","planned","画面","可调","mm","event-material","em-120","品类入口","event-material",0],
["event-material","string-tie-document-envelope","纽扣绕绳式档案袋（已移到「包装盒」）","beta","正面、背面与翻盖","可调","mm","packaging","string-tie-envelope","品类入口","packaging",0],
["event-material","transparent-id-card-sleeve","透明身份证卡套","planned","正面、背面","可调","mm","event-material","transparent-id-card-sleeve","品类入口","event-material",0],
["merchandise","button-badge-32","32 mm 吧唧","stable","正面","固定","mm","merchandise","button-badge-32","品类入口","merchandise",0],
["merchandise","button-badge-44","44 mm 吧唧","stable","正面","固定","mm","merchandise","button-badge-44","品类入口","merchandise",0],
["merchandise","button-badge-58","58 mm 吧唧","stable","正面","固定","mm","merchandise","button-badge-58","精确款式","button-badge-58",0],
["merchandise","button-badge-75","75 mm 吧唧","stable","正面","固定","mm","merchandise","button-badge-75","品类入口","merchandise",0],
["merchandise","acrylic-standee","亚克力立牌","stable","正面","可调","mm","merchandise","acrylic-standee","精确款式","acrylic-standee",0],
["merchandise","acrylic-multi-insert-standee","多插亚克力立牌","stable","正面","可调","mm","merchandise","acrylic-multi-insert-standee","精确款式","acrylic-multi-insert-standee",1],
["merchandise","acrylic-magnetic-dress-up","磁吸换装立牌","planned","正面","可调","mm","merchandise","acrylic-magnetic-dress-up","精确款式","acrylic-magnetic-dress-up",0],
["merchandise","acrylic-spring-shaker","亚克力弹簧摇摇乐","planned","正面","可调","mm","merchandise","acrylic-spring-shaker","精确款式","acrylic-spring-shaker",0],
["merchandise","acrylic-photo-stand","亚克力相框立牌","beta","正面","可调","mm","merchandise","acrylic-photo-stand","精确款式","acrylic-photo-stand",0],
["merchandise","acrylic-rocking-standee","亚克力摇摇乐立牌","planned","正面","可调","mm","merchandise","acrylic-rocking-standee","品类入口","merchandise",0],
["merchandise","acrylic-keychain","亚克力挂件","stable","正面、背面","可调","mm","merchandise","acrylic-keychain","精确款式","acrylic-keychain",0],
["merchandise","acrylic-cutout","异形亚克力板","stable","正面","可调","mm","merchandise","acrylic-cutout","品类入口","merchandise",0],
["merchandise","acrylic-keychain-set","多件亚克力挂件","beta","正面、背面","可调","mm","merchandise","acrylic-keychain-set","精确款式","acrylic-keychain-set",0],
["merchandise","acrylic-shaker-charm","亚克力流沙摇摇乐挂件","planned","正面、背面","可调","mm","merchandise","acrylic-shaker-charm","品类入口","merchandise",0],
["merchandise","acrylic-epoxy-keychain","滴胶亚克力挂件","beta","正面","可调","mm","merchandise","acrylic-keychain","精确款式","acrylic-keychain",0],
["merchandise","acrylic-vinyl-slider","抽拉式 CD 亚克力钥匙扣","stable","封套和唱片共用图（1:1）、背盖（共用封面）、唱片（封面自动圆裁）","固定","mm","merchandise","acrylic-vinyl-slider","精确款式","acrylic-vinyl-slider",1],
["merchandise","acrylic-phone-grip","滴胶手机气囊支架","stable","正面","可调","mm","merchandise","acrylic-phone-grip","精确款式","acrylic-phone-grip",1],
["merchandise","acrylic-hair-clip","亚克力发夹","planned","正面、背面","可调","mm","merchandise","acrylic-hair-clip","品类入口","merchandise",0],
["merchandise","acrylic-block","亚克力砖","beta","正面","可调","mm","merchandise","acrylic-block","品类入口","merchandise",0],
["merchandise","acrylic-epoxy-fridge-magnet","异形滴胶亚克力冰箱贴","planned","正面","可调","mm","merchandise","acrylic-epoxy-fridge-magnet","品类入口","merchandise",0],
["merchandise","acrylic-photo-stick","亚克力打卡棒","planned","正面、背面","可调","mm","merchandise","acrylic-photo-stick","品类入口","merchandise",0],
["merchandise","acrylic-split-photo-stick","分体式亚克力打卡棒","planned","正面、背面","可调","mm","merchandise","acrylic-split-photo-stick","精确款式","acrylic-split-photo-stick",0],
["merchandise","acrylic-clear-card","亚克力透卡","beta","正面、背面","可调","mm","merchandise","acrylic-clear-card","品类入口","merchandise",0],
["merchandise","sticker-sheet-a5","半切异形模切贴纸","beta","正面","可调","mm","merchandise","sticker-sheet-a5","品类入口","merchandise",0],
["merchandise","shikishi","色纸","planned","正面","固定","mm","merchandise","shikishi","品类入口","merchandise",0],
["merchandise","custom-shaped-luggage-tag","异形行李牌","planned","正面、背面","可调","mm","merchandise","custom-shaped-luggage-tag","品类入口","merchandise",0],
["merchandise","ceramic-mug-11oz","11oz 陶瓷马克杯","planned","环绕印刷面","固定","mm","merchandise","ceramic-mug-11oz","精确款式","ceramic-mug-11oz",0],
["merchandise","die-cut-sticker","全切异形模切贴纸","beta","画面","可调","mm","merchandise","die-cut-sticker","品类入口","merchandise",0],
["merchandise","tinplate-badge-25","马口铁徽章 · 25 mm","beta","正面","固定","mm","merchandise","tinplate-badge-25","精确款式","tinplate-badge-25",0],
["merchandise","tinplate-badge-32","马口铁徽章 · 32 mm","beta","正面","固定","mm","merchandise","tinplate-badge-32","精确款式","tinplate-badge-32",0],
["merchandise","tinplate-badge-44","马口铁徽章 · 44 mm","beta","正面","固定","mm","merchandise","tinplate-badge-44","精确款式","tinplate-badge-44",0],
["merchandise","tinplate-badge-58","马口铁徽章 · 58 mm","beta","正面","固定","mm","merchandise","tinplate-badge-58","精确款式","tinplate-badge-58",0],
["merchandise","tinplate-badge-75","马口铁徽章 · 75 mm","beta","正面","固定","mm","merchandise","tinplate-badge-75","精确款式","tinplate-badge-75",0],
["phone-case","iphone-17-pro-max","iPhone 17 Pro Max 手机壳","planned","外侧背面","固定","mm","phone-case","iphone-17-pro-max","品类入口","phone-case",0],
["phone-case","hard-shell-iphone-17","定制硅胶手机壳 · iPhone 17","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-17","精确款式","hard-shell-iphone-17",1],
["phone-case","hard-shell-iphone-17-pro","定制硅胶手机壳 · iPhone 17 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-17-pro","精确款式","hard-shell-iphone-17-pro",1],
["phone-case","hard-shell-iphone-17-pro-max","定制硅胶手机壳 · iPhone 17 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-17-pro-max","精确款式","hard-shell-iphone-17-pro-max",1],
["phone-case","hard-shell-iphone-air","定制硅胶手机壳 · iPhone Air","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-air","精确款式","hard-shell-iphone-air",1],
["phone-case","hard-shell-iphone-16","定制硅胶手机壳 · iPhone 16","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-16","精确款式","hard-shell-iphone-16",1],
["phone-case","hard-shell-iphone-16-pro","定制硅胶手机壳 · iPhone 16 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-16-pro","精确款式","hard-shell-iphone-16-pro",1],
["phone-case","hard-shell-iphone-16-pro-max","定制硅胶手机壳 · iPhone 16 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-16-pro-max","精确款式","hard-shell-iphone-16-pro-max",1],
["phone-case","hard-shell-iphone-16-plus","定制硅胶手机壳 · iPhone 16 Plus","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-16-plus","精确款式","hard-shell-iphone-16-plus",1],
["phone-case","hard-shell-iphone-15","定制硅胶手机壳 · iPhone 15","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-15","精确款式","hard-shell-iphone-15",1],
["phone-case","hard-shell-iphone-15-pro","定制硅胶手机壳 · iPhone 15 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-15-pro","精确款式","hard-shell-iphone-15-pro",1],
["phone-case","hard-shell-iphone-15-pro-max","定制硅胶手机壳 · iPhone 15 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-15-pro-max","精确款式","hard-shell-iphone-15-pro-max",1],
["phone-case","hard-shell-iphone-14","定制硅胶手机壳 · iPhone 14","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-14","精确款式","hard-shell-iphone-14",1],
["phone-case","hard-shell-iphone-14-pro","定制硅胶手机壳 · iPhone 14 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-14-pro","精确款式","hard-shell-iphone-14-pro",1],
["phone-case","hard-shell-iphone-14-pro-max","定制硅胶手机壳 · iPhone 14 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-14-pro-max","精确款式","hard-shell-iphone-14-pro-max",1],
["phone-case","hard-shell-iphone-13","定制硅胶手机壳 · iPhone 13","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-13","精确款式","hard-shell-iphone-13",1],
["phone-case","hard-shell-iphone-13-pro","定制硅胶手机壳 · iPhone 13 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-13-pro","精确款式","hard-shell-iphone-13-pro",1],
["phone-case","hard-shell-iphone-13-pro-max","定制硅胶手机壳 · iPhone 13 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-13-pro-max","精确款式","hard-shell-iphone-13-pro-max",1],
["phone-case","hard-shell-iphone-12","定制硅胶手机壳 · iPhone 12","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-12","精确款式","hard-shell-iphone-12",1],
["phone-case","hard-shell-iphone-12-pro","定制硅胶手机壳 · iPhone 12 Pro","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-12-pro","精确款式","hard-shell-iphone-12-pro",1],
["phone-case","hard-shell-iphone-12-pro-max","定制硅胶手机壳 · iPhone 12 Pro Max","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-12-pro-max","精确款式","hard-shell-iphone-12-pro-max",1],
["phone-case","hard-shell-iphone-11","定制硅胶手机壳 · iPhone 11","stable","外侧背面","固定","mm","phone-case","hard-shell-iphone-11","精确款式","hard-shell-iphone-11",1],
["phone-case","hard-shell-iphone-18-pro","硬壳手机壳 · iPhone 18 Pro","planned","外侧背面","固定","mm","phone-case","hard-shell-iphone-18-pro","精确款式","hard-shell-iphone-18-pro",1],
["phone-case","hard-shell-iphone-18-pro-max","硬壳手机壳 · iPhone 18 Pro Max","planned","外侧背面","固定","mm","phone-case","hard-shell-iphone-18-pro-max","精确款式","hard-shell-iphone-18-pro-max",1],
["phone-case","hard-shell-iphone-14-plus","硬壳手机壳 · iPhone 14 Plus","planned","外侧背面","固定","mm","phone-case","hard-shell-iphone-14-plus","精确款式","hard-shell-iphone-14-plus",1],
["phone-case","hard-shell-iphone-15-plus","硬壳手机壳 · iPhone 15 Plus","planned","外侧背面","固定","mm","phone-case","hard-shell-iphone-15-plus","精确款式","hard-shell-iphone-15-plus",1],
["coaster","ceramic-square-100","方形陶瓷杯垫","planned","正面","固定","mm","coaster","ceramic-square-100","品类入口","coaster",0],
["coaster","ceramic-round-103","圆形陶瓷杯垫","planned","正面","固定","mm","coaster","ceramic-round-103","品类入口","coaster",0],
["coaster","diatomite-square-100","方形硅藻泥杯垫","planned","正面","固定","mm","coaster","diatomite-square-100","品类入口","coaster",0],
["coaster","diatomite-round-103","圆形硅藻泥杯垫","planned","正面","固定","mm","coaster","diatomite-round-103","品类入口","coaster",0],
["fridge-magnet","acrylic-60x90-2mm","亚克力冰箱贴 · 6×9 cm · 厚 2 mm","beta","正面","固定","mm","fridge-magnet","acrylic-60x90-2mm","品类入口","fridge-magnet",0],
["fridge-magnet","acrylic-50x50-5mm","亚克力冰箱贴 · 5×5 cm · 厚 5 mm","beta","正面","固定","mm","fridge-magnet","acrylic-50x50-5mm","品类入口","fridge-magnet",0],
["card","custom","卡片","beta","正面、背面","可调","mm","card","custom","精确款式","flat-card",1],
["card","poker","扑克（已并入「卡片」）","beta","正面、背面","固定","mm","card","custom","精确款式","flat-card",1],
["card","bridge","桥牌（已并入「卡片」）","beta","正面、背面","固定","mm","card","custom","精确款式","flat-card",1],
["card","square-70","方卡 70（已并入「卡片」）","beta","正面、背面","固定","mm","card","custom","精确款式","flat-card",1],
["card","folding-card","贺卡 / 请柬","beta","展开正面、展开背面","可调","mm","card","folding-card","精确款式","folding-card",0],
["card","zhongyun-photocard","小卡","beta","正面、背面","可调","mm","card","zhongyun-photocard","精确款式","flat-card",1],
["card","photocard","照片卡（已并入「卡片」）","beta","正面、背面","固定","mm","card","custom","精确款式","flat-card",1],
["card","rz-holographic-tickets-5c22930e4b","镭射票 · 350g铜版纸 · 覆膜","planned","正面、背面","可调","mm","card","rz-holographic-tickets-5c22930e4b","品类入口","card",0],
["card","rz-instant-photos-4d9cc2f66a","胶片拍立得","planned","正面、背面","可调","mm","card","rz-instant-photos-4d9cc2f66a","品类入口","card",0],
["card","rz-instant-photos-22078db707","三联胶片拍立得","planned","正面、背面","可调","mm","card","rz-instant-photos-22078db707","品类入口","card",0],
["card","rz-postcards-e909e72dc4","明信片 · 350g铜版纸 · 亮膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-postcards-e909e72dc4","品类入口","card",0],
["card","rz-postcards-a1be48d0ec","明信片 · 350g铜版纸 · 哑膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-postcards-a1be48d0ec","品类入口","card",0],
["card","rz-coasters-e408cd2d4a","纸杯垫 · 圆角方形 · 350g铜版纸 · 覆膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-coasters-e408cd2d4a","品类入口","card",0],
["card","rz-holographic-tickets-c8a392236a","镭射票 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-holographic-tickets-c8a392236a","品类入口","card",0],
["card","rz-square-cards-9b9bf6be7e","方卡 · 350g铜版纸 · 覆膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-square-cards-9b9bf6be7e","品类入口","card",0],
["card","rz-square-cards-14dbeeb5a7","方卡 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-square-cards-14dbeeb5a7","品类入口","card",0],
["card","rz-postcards-097a371247","明信片 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-postcards-097a371247","品类入口","card",0],
["card","rz-photocards-04b313491f","小卡 / 闪卡 · 圆角 · 700g铜版纸 · 亮膜","planned","正面、背面","可调","mm","card","rz-photocards-04b313491f","品类入口","card",0],
["card","rz-ticket-stubs-c3e3c1a90e","票根 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-ticket-stubs-c3e3c1a90e","品类入口","card",0],
["card","rz-stamps-a9ed4c173d","邮票 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-stamps-a9ed4c173d","品类入口","card",0],
["card","rz-tarot-cards-fabd9a307d","塔罗牌 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-tarot-cards-fabd9a307d","品类入口","card",0],
["card","rz-photocards-a98023e075","小卡 / 闪卡 · 圆角 · 350g铜版纸 · 覆膜","planned","正面、背面","可调","mm","card","rz-photocards-a98023e075","品类入口","card",0],
["card","rz-hanafuda-cards-8dc0415d62","花札牌 · 600g银卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-hanafuda-cards-8dc0415d62","品类入口","card",0],
["card","rz-instant-photos-9049a7e78c","拍立得 · 铜版纸 · 覆膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-instant-photos-9049a7e78c","品类入口","card",0],
["card","rz-photocards-e9fcf6dd5b","小卡 / 闪卡 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-photocards-e9fcf6dd5b","品类入口","card",0],
["card","rz-instant-photos-adaf46243c","拍立得 · 600g银卡纸 / 镭射云纹卡纸 / 镭射冰裂卡纸 / 镭射漩涡卡纸 / 镭射线条卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-instant-photos-adaf46243c","品类入口","card",0],
["card","rz-instant-photos-294506bb01","拍立得 · 350g铜版纸 · 覆膜","planned","正面、背面","可调","mm","card","rz-instant-photos-294506bb01","品类入口","card",0],
["card","rz-instant-photos-91a8232592","拍立得 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-instant-photos-91a8232592","品类入口","card",0],
["card","rz-embedded-stamp-c111523128","内嵌邮票明信片 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-embedded-stamp-c111523128","品类入口","card",0],
["card","rz-postcards-2183e0becf","明信片 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-postcards-2183e0becf","品类入口","card",0],
["card","rz-postcards-a803000106","明信片 · 300g白卡纸 · 哑膜","planned","正面、背面","可调","mm","card","rz-postcards-a803000106","品类入口","card",0],
["card","rz-square-cards-c531b857d2","方卡 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-square-cards-c531b857d2","品类入口","card",0],
["card","rz-square-cards-d6ad3f5b18","方卡 · 350g铜版纸 · 哑膜","planned","正面、背面","可调","mm","card","rz-square-cards-d6ad3f5b18","品类入口","card",0],
["card","rz-coasters-7efa1587ea","纸杯垫 · 圆形 · 600g银卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-coasters-7efa1587ea","品类入口","card",0],
["card","rz-coasters-a29a7cf75b","纸杯垫 · 圆角方形 · 600g银卡纸 / 镭射银卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-coasters-a29a7cf75b","品类入口","card",0],
["card","rz-photocards-6f2765b309","小卡 / 闪卡 · 350g铜版纸 · 覆膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-photocards-6f2765b309","品类入口","card",0],
["card","rz-photocards-1926e4df0b","小卡 / 闪卡 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-photocards-1926e4df0b","品类入口","card",0],
["card","rz-postcards-f13bbce4f2","明信片 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-postcards-f13bbce4f2","品类入口","card",0],
["card","rz-instant-photos-73f2555ec3","拍立得 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-instant-photos-73f2555ec3","品类入口","card",0],
["card","rz-photocards-64f6cac568","小卡 / 闪卡 · 500g幻彩卡纸 / 银云彩卡纸 / 银葱卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-photocards-64f6cac568","品类入口","card",0],
["card","rz-instant-photos-de44afc8c8","拍立得 · 500g幻彩卡纸 / 银云彩卡纸 / 银葱卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-instant-photos-de44afc8c8","品类入口","card",0],
["card","rz-postcards-59df145620","明信片 · 500g幻彩卡纸 / 银云彩卡纸 / 银葱卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-postcards-59df145620","品类入口","card",0],
["card","rz-shaped-paper-952c205ca7","自定义 / 异形纸片 · 300g珠光纸 / 白瓷卡纸 / 碎钻卡纸 / 镭射云纹卡纸","planned","正面、背面","可调","mm","card","rz-shaped-paper-952c205ca7","品类入口","card",0],
["card","rz-postcards-9e17050f5c","花边明信片 · 300g珠光纸 · 100×150mm","planned","正面、背面","可调","mm","card","rz-postcards-9e17050f5c","品类入口","card",0],
["card","rz-instant-photos-baa9ed9baa","拍立得 · 350g铜版纸 · 覆膜 · 边框烫色","planned","正面、背面","可调","mm","card","rz-instant-photos-baa9ed9baa","品类入口","card",0],
["card","rz-instant-photos-4a8a897f02","花边拍立得 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-instant-photos-4a8a897f02","品类入口","card",0],
["card","rz-postcards-7aebeba071","明信片 · 350g铜版纸 · 覆膜 · 边框烫色","planned","正面、背面","可调","mm","card","rz-postcards-7aebeba071","品类入口","card",0],
["card","rz-instant-photos-7780a21004","满烫拍立得 · 覆膜 · 满烫","planned","正面、背面","可调","mm","card","rz-instant-photos-7780a21004","品类入口","card",0],
["card","rz-stamps-0edf54254c","邮票 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-stamps-0edf54254c","品类入口","card",0],
["card","rz-tarot-cards-97951a5261","塔罗牌 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-tarot-cards-97951a5261","品类入口","card",0],
["card","rz-photocards-d8f691235b","花边小卡 / 闪卡 · 300g珠光纸 · 65×90mm","planned","正面、背面","可调","mm","card","rz-photocards-d8f691235b","品类入口","card",0],
["card","rz-stamps-ec4c331f69","邮票 · 350g铜版纸 · 覆膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-stamps-ec4c331f69","品类入口","card",0],
["card","rz-holographic-tickets-45fbcafa79","镭射票 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-holographic-tickets-45fbcafa79","品类入口","card",0],
["card","rz-ticket-stubs-aba35f112f","票根 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-ticket-stubs-aba35f112f","品类入口","card",0],
["card","rz-shaped-paper-956959dbba","异形珠光纸片","planned","正面、背面","可调","mm","card","rz-shaped-paper-956959dbba","品类入口","card",0],
["card","rz-square-cards-259f9af4eb","方卡 · 光刻白瓷卡纸 · 磨砂UV","planned","正面、背面","可调","mm","card","rz-square-cards-259f9af4eb","品类入口","card",0],
["card","rz-stamps-a6db52ea1a","花边邮票 · 300g珠光纸 / 白瓷卡纸 / 镭射云纹卡纸 · 55×55mm","planned","正面、背面","可调","mm","card","rz-stamps-a6db52ea1a","品类入口","card",0],
["card","rz-stamps-45f1b7070e","花边邮票 · 300g珠光纸 / 白瓷卡纸 / 镭射云纹卡纸 · 45×65mm","planned","正面、背面","可调","mm","card","rz-stamps-45f1b7070e","品类入口","card",0],
["card","rz-postcards-03e1291192","花边明信片 · 180g硫酸纸 · 100×150mm","planned","正面、背面","可调","mm","card","rz-postcards-03e1291192","品类入口","card",0],
["card","rz-stamps-2f115a2831","多彩仿烫邮票","planned","正面、背面","可调","mm","card","rz-stamps-2f115a2831","品类入口","card",0],
["card","rz-stamps-788a7fc681","多联邮票 · 300g珠光纸","planned","正面、背面","可调","mm","card","rz-stamps-788a7fc681","品类入口","card",0],
["card","rz-stamps-348d982bc1","碎钻多彩仿烫邮票","planned","正面、背面","可调","mm","card","rz-stamps-348d982bc1","品类入口","card",0],
["card","rz-stamps-473f75bfe9","碎玻璃多彩仿烫邮票","planned","正面、背面","可调","mm","card","rz-stamps-473f75bfe9","品类入口","card",0],
["card","rz-postcards-a65e8b826a","多彩仿烫明信片","planned","正面、背面","可调","mm","card","rz-postcards-a65e8b826a","品类入口","card",0],
["card","rz-instant-photos-5ddb6c4ba0","多彩仿烫拍立得","planned","正面、背面","可调","mm","card","rz-instant-photos-5ddb6c4ba0","品类入口","card",0],
["card","rz-postcards-e70408c485","花边明信片 · 300g白瓷卡纸 / 碎钻卡纸 / 镭射云纹卡纸 · 100×150mm","planned","正面、背面","可调","mm","card","rz-postcards-e70408c485","品类入口","card",0],
["card","rz-photocards-216bc87bcc","多彩仿烫小卡","planned","正面、背面","可调","mm","card","rz-photocards-216bc87bcc","品类入口","card",0],
["card","rz-postcards-35c151a738","多彩仿烫蕾丝花边明信片 · 100×150mm","planned","正面、背面","可调","mm","card","rz-postcards-35c151a738","品类入口","card",0],
["card","rz-shaped-paper-d7ef5bfff3","自定义 / 异形纸片 · 300g白瓷卡纸 / 碎钻卡纸 / 镭射云纹卡纸","planned","正面、背面","可调","mm","card","rz-shaped-paper-d7ef5bfff3","品类入口","card",0],
["card","rz-postcards-2362f505e3","明信片 · 350g铜版纸 · 覆膜","planned","正面、背面","可调","mm","card","rz-postcards-2362f505e3","品类入口","card",0],
["card","rz-instant-photos-b7bfb312b7","花边拍立得 · 300g白瓷卡纸 / 镭射云纹卡纸","planned","正面、背面","可调","mm","card","rz-instant-photos-b7bfb312b7","品类入口","card",0],
["card","rz-photocards-6aa2dcecba","花边小卡 / 闪卡 · 300g白瓷卡纸 / 镭射云纹卡纸 · 65×90mm","planned","正面、背面","可调","mm","card","rz-photocards-6aa2dcecba","品类入口","card",0],
["card","rz-stamps-740c7d6f96","镭射蝴蝶邮票","planned","正面、背面","可调","mm","card","rz-stamps-740c7d6f96","品类入口","card",0],
["card","rz-photocards-904e11659c","烫色小卡（圆角款） · 覆膜 · 烫色","planned","正面、背面","可调","mm","card","rz-photocards-904e11659c","品类入口","card",0],
["card","rz-photocards-63f43bb670","小卡 / 闪卡 · 350g铜版纸 · 亮膜 · 浮雕烫色","planned","正面、背面","可调","mm","card","rz-photocards-63f43bb670","品类入口","card",0],
["lenticular-card","two-image-flip","光栅卡","beta","正面双图、背面固定图","可调","mm","lenticular-card","two-image-flip","精确款式","lenticular-two-image",1],
["canvas-bag","canvas-tote","托特包","stable","正面、背面","固定","mm","canvas-bag","canvas-tote","目录默认","catalog-default",0],
["canvas-bag","canvas-magnetic","磁吸扣帆布袋","stable","正面、背面","固定","mm","canvas-bag","canvas-magnetic","目录默认","catalog-default",0],
["paper-relief","layered-cut-paper","镂空叠层纸雕","planned","叠层正面、背板","可调","mm","paper-relief","layered-cut-paper","精确款式","layered-cut-paper",0],
["origami","dart-airplane-v1","尖头纸飞机","planned","纸张正面、纸张背面","可调","mm","origami","dart-airplane-v1","品类入口","origami",0],
["packaging","tuck-box","插盖盒","beta","正面板、背面板、左侧板、右侧板、顶盖、底盖","可调","mm","packaging","tuck-box","精确款式","tuck-box",0],
["packaging","mailer-box","飞机盒","planned","底面、前墙、后墙、左墙、右墙、盖面","可调","mm","packaging","mailer-box","品类入口","packaging",0],
["packaging","presentation-folder","封套","planned","画面","固定","mm","packaging","presentation-folder","品类入口","packaging",0],
["packaging","paper-bag","手提袋","planned","画面","可调","mm","packaging","paper-bag","品类入口","packaging",0],
["packaging","string-tie-envelope","纽扣绕绳档案袋","planned","正面、背面与翻盖","可调","mm","packaging","string-tie-envelope","品类入口","packaging",0],
["packaging","paper-cup","广告纸杯","planned","画面","可调","mm","packaging","paper-cup","品类入口","packaging",0],
["square-cushion","square-cushion-insert-50","方形抱枕","beta","正面、背面","固定","mm","square-cushion","square-cushion-insert-50","目录默认","catalog-default",0],
["square-cushion","square-cushion-insert-33","方形抱枕 · 33 cm","beta","正面、背面","固定","mm","square-cushion","square-cushion-insert-33","目录默认","catalog-default",0],
["square-cushion","square-cushion-insert-40","方形抱枕 · 40 cm","beta","正面、背面","固定","mm","square-cushion","square-cushion-insert-40","目录默认","catalog-default",0],
["square-cushion","square-cushion-insert-45","方形抱枕 · 45 cm","beta","正面、背面","固定","mm","square-cushion","square-cushion-insert-45","目录默认","catalog-default",0],
["square-cushion","square-cushion-insert-60","方形抱枕 · 60 cm","beta","正面、背面","固定","mm","square-cushion","square-cushion-insert-60","目录默认","catalog-default",0],
["photo-doll","photo-doll-wire-20","老鼠干玩偶","beta","正面、背面","固定","mm","photo-doll","photo-doll-wire-20","目录默认","catalog-default",0],
["photo-doll","photo-doll-soft-15","老鼠干玩偶 · 15 cm 无骨架","beta","正面、背面","固定","mm","photo-doll","photo-doll-soft-15","目录默认","catalog-default",0],
["photo-doll","photo-doll-wire-25","老鼠干玩偶 · 25 cm 有骨架","beta","正面、背面","固定","mm","photo-doll","photo-doll-wire-25","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-40","异形抱枕","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-40","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-30","异形抱枕 · 30 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-30","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-35","异形抱枕 · 35 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-35","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-45","异形抱枕 · 45 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-45","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-50","异形抱枕 · 50 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-50","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-60","异形抱枕 · 60 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-60","目录默认","catalog-default",0],
["shaped-cushion","shaped-cushion-70","异形抱枕 · 70 cm","beta","正面、背面","固定","mm","shaped-cushion","shaped-cushion-70","目录默认","catalog-default",0],
["canvas-art","canvas-art-40x60","帆布装饰画","beta","正面","固定","mm","canvas-art","canvas-art-40x60","目录默认","catalog-default",0]
];
const byID=new Map(records.map(v=>[v[0]+'/'+v[1],v]));
const cat=el('category'), product=el('product'), scene=el('case');
const node=(type,txt,cls)=>{
 const x=document.createElement(type);
 if(txt)x.textContent=txt;
 if(cls)x.className=cls;
 return x;
};
const B=(t,s='',k='common',f='')=>({t,s,k,f});
const A=(t,s,f='Agent 再思考一轮')=>B(t,s,'agent',f);
const P=(t,s,f='程序自动执行')=>B(t,s,'item',f);
const M=(t,s,f='图像模型')=>B(t,s,'model',f);
const X=(t,s)=>B(t,s,'halt','本次停止');
const Q=(t,s='')=>B(t,s,'common question');
const graphs=new Map();
function paint(id,rows){
 const replay=typeof id!=='string';
 const host=replay?id:el(id);
 if(!replay&&id!=='route'){
   const turns=rows.flat().filter(u=>u.k.split(' ').includes('agent')).length;
   const calls=rows.flat().filter(u=>u.k.split(' ').includes('model')).length;
   const stages={intake:'接单',safety:'Agent 安全',planner:'计划',exec:'制作',receipt:'回执',end:'交付'};
   const count=node('div',stages[id]+'示例 · Agent 规划 '+turns+' 轮'+(calls?' · 另有 '+calls+' 个模型处理步骤':''),'count');
   count.setAttribute('role','status');
   host.before(count);
 }
 const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
 lines.setAttribute('class','links');
 lines.setAttribute('aria-hidden','true');
 host.replaceChildren(lines);
 const shapes=rows.map(row=>{
   const entries=Array.isArray(row)?row:[row];
   const div=node('div',null,'rowline'+(entries.length>1?' fork':''));
   host.append(div);
   return entries.map(unit=>{
     const box=node('div',null,'unit '+unit.k);
     if(unit.f)box.append(node('span',unit.f,'flag'));
     box.append(node('strong',unit.t));
     if(unit.s)box.append(node('small',unit.s));
     if(replay){
       box.dataset.work=unit.work||'other';
       if(unit.bad)box.classList.add('step-error');
       const timing=node('span',unit.time,'step-time');
       if(unit.bad)timing.prepend(node('b',unit.blocked?'✖ 拦截':'✖ 出错','error-label'));
       if(unit.offset!=null)timing.append(node('small','+'+(unit.offset/1000).toFixed(2)+' 秒','trace-stamp'));
       box.append(timing);
       for(const [label,duration] of unit.parts||[]){
         const part=node('div',null,'step-part');
         part.append(node('span',label),node('b',duration));
         box.append(part);
       }
     }
     div.append(box);
     return {...unit,box};
   });
 });
 function draw(){
   const base=host.getBoundingClientRect();
   if(!base.width||!base.height)return;
   lines.replaceChildren();
   function path(d,color,dash){
     const p=document.createElementNS(lines.namespaceURI,'path');
     p.setAttribute('d',d);
     p.setAttribute('stroke',color);
     p.setAttribute('fill','none');
     p.setAttribute('stroke-width','1.25');
     p.setAttribute('stroke-linecap','round');
     p.setAttribute('stroke-linejoin','round');
     if(dash)p.setAttribute('stroke-dasharray','4 4');
     lines.append(p);
   }
   shapes.flat().forEach(unit=>{
     const b=unit.box.getBoundingClientRect();
     unit.x=b.left-base.left+b.width/2;
     unit.top=b.top-base.top;
     unit.bottom=b.bottom-base.top;
   });
   const gray='var(--wire)',orange='var(--c2)';
   for(let i=1;i<shapes.length;i++){
     const from=shapes[i-1];
     const to=shapes[i];
     from.forEach(a=>to.forEach(b=>{
       const y=a.bottom+0.3,y2=b.top-1,mid=(y+y2)/2,dist=b.x-a.x;
       const m=Math.sign(dist),r=Math.min(7,Math.abs(dist)/2,(mid-y)/1.65);
       const dashed=b.k.includes('again');
       const ink=b.k.includes('again')?orange:b.k.includes('halt')?'var(--c4)':gray;
       const start='M'+a.x+' '+y;
       const d=Math.abs(dist)<1?start+' V'+y2:start+' V'+(mid-r)+' q0 '+r+' '+(r*m)+' '+r+' H'+(b.x-m*r)+' q'+(r*m)+' 0 '+(r*m)+' '+r+' V'+y2;
       path(d,ink,dashed);
       path('M'+(b.x-3.4)+' '+(y2-4)+' l3.4 4 3.4 -4',ink);
     }));
   }
 }
 graphs.set(host,draw);draw();
}
const observer=new ResizeObserver(entries=>entries.forEach(e=>graphs.get(e.target)?.()));
for(const g of root.querySelectorAll('.diagram'))observer.observe(g);

// Each switch selects a single trace. Only parallel work is drawn side by side.
const flow={entry:'full',lookup:'found',guard:'new',verdict:'allow',recheck:'pass',cdplan:'single',intent:'ready',recovery:'pass',grant:'yes',exception:'none',result:'ok',outcome:'verified'};
const extra=b=>({...b,k:b.k+' again',f:'↺ '+b.f});
// Use the visible label because some controls share a key but describe different paths.
const optionHelp={
 '完整目录':'网页随请求发送全部制品和款式资料。普通新建任务通常走这条路。',
 '指纹命中':'网页只发目录的识别码。后端找到内容完全相同的副本，直接复用，省去传整份目录。',
 '缺快照补交':'后端找不到识别码对应的目录。网页沿用原任务标识补交完整目录，再继续接单。',
 '提交超时':'网页还没收到答复，任务可能已经入队。先查原任务，再决定是否重发。',
 '快照损坏':'找到了目录副本，但内容校验失败。后端停止接单，避免使用错误规格。',
 '无权限':'当前账号无权操作该项目或对话。后端在入队前拒绝请求。',
 '已入队':'查到原任务后，网页重新连接它的进度，不再创建第二个任务。',
 '确认未入队':'查明原任务没有创建，才用相同标识重新提交。',
 '仍未确认':'查单也没有得到确定结果，继续等原任务状态，避免重复执行。',
 '新需求':'用户刚提出一个任务。轻量审核模型先判断用户想做什么、可以操作哪些内容。',
 '补充文字':'用户在追问后输入了新文字或改了选项说明，需要重新确认操作范围。',
 '只选已有选项':'用户点选已有答案，没有补充文字。程序检查原授权，通常不再调用审核模型。',
 '工具回调':'网页或工具把执行结果交还给原任务。程序检查原授权，再决定下一步。',
 '授权有效':'原任务的授权仍可使用，程序继续处理已确认的操作。',
 '缺少授权':'没有可沿用的授权，原任务不能继续执行。',
 '放行':'意图清楚，程序可以在本轮获准的范围内继续。',
 '范围不清':'无法确定要操作哪个对象或使用哪些素材，先请用户说明。',
 '拒绝':'审核明确拒绝了这次请求，流程停止。',
 '审核异常':'调用超时、失败或返回格式无效。时间允许时再审核一次。',
 '授权不足':'已理解需求，但无法授予所需操作权限，程序停止执行。',
 '一份有效计划':'空项目首次用文字制作 CD。模型一次给出完整目标和封面创意，程序只写入一次。',
 '两份相同计划':'同一轮出现两条参数一致的指令。程序比对后合并，不会多生一张图。',
 '冲突或无效':'两份计划不一致，或缺少必填信息。程序停止本次新建，不会擅自选一份执行。',
 '未确认空项目':'新对话也可能属于已有项目。无法确认项目为空时，保留常规规划工具。',
 '信息齐全':'已能确定制品和要求，Agent 可以直接安排制作计划。',
 '需补读规格':'缺少尺寸、印刷面等信息，先查目录，再根据查到的规格规划。',
 '需追问用户':'关键选项只有用户能确定，例如手机壳的机型。先等用户选择。',
 '计划校验失败':'程序发现计划目标或参数不合规，退回给 Agent 修正后再提交。',
 '规划异常':'规划模型调用失败或没有返回有效动作。可恢复时重试，达到上限后停止。',
 '只承诺未执行':'Agent 只回复会帮忙制作，尚未调用工具。这里演示手机壳如何触发重新规划。',
 '仅咨询':'用户只在询问信息，回答后即可结束，不创建制品。',
 '预算用尽':'本轮已达到执行限制。停止安排新步骤，保留已有成果。',
 '① 精确款式':'品类和款式都有专门规则，直接套用。例如抽拉式 CD 复用一张方形封面。',
 '② 品类入口':'没有该款式的专门规则，改用品类通用做法，同时保留所选尺寸和规格。',
 '③ 目录默认':'前两级都没找到规则，程序提供目录里的规格，Agent 再选制作工具。',
 '满足自动执行条件':'目标、授权和所需素材符合这款制品的规则，程序可以按规则接手后续步骤。',
 '自动流程未启用':'本次没有交给程序连续执行，后续工具由 Agent 根据结果逐步选择。',
 '纯文字 · 新建整背插画':'只有文字创意。先按机型生成背面插画，再用模板处理镜头孔位。',
 '单张上传 · 保留主体并延展背景':'保留照片主体，画面不足以覆盖背板时补足背景。',
 '照片排版 · 1 至 5 张':'按上传数量直接排版，单张铺图或多张拼贴。',
 '原图直放 · 禁止改图':'用户要求保留上传原图，只调整它在模板上的位置和大小。',
 '文字主题 · 新建封面':'根据文字生成一张方图，用于封套、背盖和圆形唱片。',
 '已确认的上传方图':'用户已经确认了方形裁剪结果，沿用该图装配，跳过生图。',
 '参考图或另有创作要求':'还需要参考素材或额外创作，Agent 先决定如何制作封面。',
 '照片抠出一个主体':'从照片中提取一个独立主体，作为透明背景的顶盖图案。',
 '文字创作新图案':'没有可直接用的图片，按描述生成适合做顶盖的新图案。',
 '直接使用透明图':'已上传背景透明的图案，可以直接制作，跳过抠图和生图。',
 '标准装配 · 多个独立插片':'各插片能单独制作，程序按规则准备插片和配套底座。',
 '插片互相依赖或底座也要印图':'插片需要对齐或底座另有图案，Agent 分别确定设计和装配要求。',
 '正面变图 + 背面固定图':'正面需要两帧切换画面，背面另做固定图案。',
 '只做正面两帧':'只制作变图正面，背面留空。优先匹配这个特殊工艺。',
 '新建 · 空白背面或同图':'只做一份正面画稿，背面留空或沿用同一张图。',
 '新建 · 双面异图':'正面和背面内容不同，需要分别制作并核对两面。',
 '做同款 · 已授权模板':'复用已经授权的母版，只替换模板允许修改的图层。',
 '新建 · 单插立牌':'制作一块插片和配套底座，核对轮廓、插榫和装配。',
 '双面 · 正反两张独立画稿':'正反面内容不同，一次安排两份画稿，分别写入对应的面。',
 '仅正面或双面同图':'只需要一份画稿，按要求用于正面或同时用于正反面。',
 '新建制品 · 按款式规格制作':'使用当前款式的尺寸和设计面，从头制作一件新制品。',
 '编辑已有文件':'保留原文件的其他内容，只修改用户指定的页面或部分。',
 '编辑已有制品':'先读取已经保存的版本，再修改指定图层或参数。',
 '同一需求新建多件制品':'一次提出多件制作要求，程序逐件跟踪所需画稿和保存结果。',
 '设计要求':'查看规划款的预期设计面和尺寸，当前仅供推演。',
 '核对项目':'查看该款开放制作后还要检查哪些内容，例如边缘、孔位或装配。',
 '文件列表命中':'网页已经能在项目中找到新封面，直接读图上版。',
 '列表未命中，按路径取图':'文件列表可能还没更新。按原图的项目路径读取同一张图，无需重新生成。',
 '已预读原画':'程序已准备好生成的图片，Agent 可以直接核对构图和孔位。',
 '需补读原画':'图片还没载入，需要 Agent 调用读图工具，再决定如何上版。',
 '一次抠出':'第一次就找到了主体，直接使用透明图继续制作。',
 '未识别到主体':'第一次没有提取到目标。条件允许时换一种描述再试一次。',
 '单张照片':'只放一张图，按背板比例和孔位调整构图。',
 '多张拼贴':'把多张上传照片放到同一块背板，分别安排位置。',
 '一次通过':'第一次导出已经符合排版要求，不需要再次编辑。',
 '需要修订':'检查发现文字溢出等排版问题，由 Agent 选择修改范围再导出。',
 '各面齐全':'每件制品需要的画稿都已备齐，可以继续装配。',
 '部分缺图':'核对清单后发现某些面还缺画稿，只补缺少的部分。',
 '只改位置或参数':'沿用已有画稿，调整位置、尺寸等参数，不再生图。',
 '需生成新画稿':'现有图案无法满足修改要求，需要生成替换内容。',
 '需要扩图':'原照片不能覆盖设计面，保留主体并补足四周背景。',
 '直接适配':'原照片已经适合模板，调整位置即可，跳过扩图。',
 '需要新画稿':'目前没有适用的原画，需要先制作再上版。',
 '已有可用图':'已经有可使用的素材，确认来源后直接装配。',
 '文件已保存':'文件工具返回成功，下一步核对文件是否能打开、导出是否齐全。',
 '保存成功':'网页回传了保存结果，接下来要核对版本和实际放置的图案。',
 '仍在执行':'上版请求已经受理，按原任务号查询进度，避免重复上版。',
 '回执丢失':'网页可能已经写入成功，但 Agent 没收到结果。先找原回执或核对已有版本。',
 '写入失败':'工具明确报告写入失败，保留已有成果，检查能否恢复。',
 '证据齐全':'已确认所需成果都可访问，满足用户要求后可以回复完成。',
 '需补查':'有保存线索但证据不足，先查已有成果，避免重复制作。',
 '完成声明缺证据':'准备回复已完成，但缺少交付依据。需要核实或说明未完成项。',
 '还有额外要求':'制品已保存，但用户还要求看预览等内容，完成剩余任务后才能结束。'
};
function explainChoices(label,id,entries,opened=false){
 const button=node('button',null,'choice-help');
 button.type='button';
 const mark=node('span','?');
 mark.setAttribute('aria-hidden','true');
 button.append(mark,'说明');
 button.setAttribute('aria-label',label+' · 选项说明');
 const panel=node('dl',null,'choice-notes');
 panel.id='uf-notes-'+id;
 button.setAttribute('aria-controls',panel.id);
 for(const [title,note,current] of entries){
   const row=node('div',null,current?'chosen':'');
   row.append(node('dt',title),node('dd',note));
   panel.append(row);
 }
 function toggle(show){
   panel.hidden=!show;
   button.setAttribute('aria-expanded',String(show));
 }
 toggle(opened);
 button.addEventListener('click',()=>toggle(panel.hidden));
 button.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
 return {button,panel};
}
function switches(id,label,items,value,controls){
 const box=el(id);
 const opened=!!box.querySelector('.choice-notes:not([hidden])');
 box.replaceChildren();
 if(!items.length)return;
 const group=node('div',null,'switches');
 group.setAttribute('role','group');
 group.setAttribute('aria-label',label);
 for(const [key,text,hint] of items){
   const button=node('button',text);
   button.type='button';
   button.dataset.key=key;
   button.setAttribute('aria-pressed',String(value===key));
   button.setAttribute('aria-controls','uf-'+controls);
   if(hint)button.append(node('small',hint));
   group.append(button);
 }
 const notes=items.map(([key,text,hint])=>{
   const subject=id==='recheck'?'审核':'规划';
   const note=key==='pass'?'再次'+subject+'成功，继续后面的流程。':
     key==='stop'?'再次'+subject+'仍然失败，达到重试上限后停止本轮。':optionHelp[text];
   return [hint?text+' · '+hint:text,note,key===value];
 });
 const {button,panel}=explainChoices(label,id,notes,opened);
 const wrap=node('div',null,'condition'),row=node('div',null,'choice-line');
 row.append(group,button);
 wrap.append(node('p',label,'prompt'),row,panel);
 box.append(wrap);
}
function readout(ctx,path,detail){
 const {target,mode,auto,brief,digital}=ctx;
 const box=node('div',null,'readout');
 box.setAttribute('role','status');
 const line=node('div',null,'sequence');
 const append=(text,role)=>{
   if(line.childElementCount)line.append(node('span','→'));
   line.append(node('b',text,role));
 };
 append('程序匹配 · 0 轮规划','item');
 if(mode==='guide')append('规划款 · 暂停','halt');
 else if(auto){
   if(brief)append('Agent 写画稿要求','agent');
   if(mode!=='square'&&(mode!=='extend'||flow.exception!=='fit')){
     append(mode==='photo'?'抠图模型':'图像模型','model');
   }
   append('程序自动上版','item');
 }else{
   append('Agent 再思考一轮','agent');
   append(digital?'程序写文件':'程序执行工具','item');
 }
 box.append(node('strong',target[2]+' · '+path),line,node('span',detail));
 el('examples').after(box);
}
const entryOptions=[
 ['full','完整目录'],['hit','指纹命中'],['miss','缺快照补交'],['lost','提交超时'],
 ['bad','快照损坏'],['denied','无权限']
];
const intentOptions=[
 ['ready','信息齐全'],['spec','需补读规格'],['ask','需追问用户'],['fix','计划校验失败'],
 ['error','规划异常'],['promise','只承诺未执行'],['consult','仅咨询'],['limit','预算用尽']
];
function intake(ctx){
 const state=flow.entry;
 const fingerprint=['hit','miss','bad'].includes(state);
 switches('entry','网页如何提交？指纹示例会切换到气囊支架。',entryOptions,state,'intake');
 switches('lookup','超时后，按原触发标识查到任务了吗？',state==='lost'?
   [['found','已入队'],['absent','确认未入队'],['unknown','仍未确认']]:[],flow.lookup,'intake');
 const rows=[
   B('用户发来需求','文字、附件、已有制品或画布选区'),
   P('网页准备项目、聊天和本轮输入','固定触发标识，取得目录快照，带上附件和客户端能力'),
   ...(ctx.cdFirst?[P('网页确认是否首次新建抽拉式 CD','纯文字且无附件时，核对本地状态和云端项目记录。仅新开对话还不足以确认项目为空。')]:[]),
   fingerprint?P('先提交目录指纹与用户校验信息','仅限符合条件的入口，例如消息含“气囊支架”、已确认的 CD 方图或已预热的做同款'):
     P('随请求提交完整目录','普通制作请求走这条路径，相同内容可复用已有快照'),
   P('后端校验用户、项目和聊天权限','每次提交都要校验，包括目录已命中的请求')
 ];
 if(state==='denied')rows.push(X('拒绝接单','没有进入队列，也没有调用 Agent。选择其他提交情况继续。'));
 else if(state==='bad')rows.push(X('快照校验失败，停止提交','返回 409。不能把损坏的快照当成缺失的快照继续用。'));
 else{
   if(state==='hit')rows.push(P('指纹匹配，读出已有完整目录','本次无需再传完整内容'));
   if(state==='miss')rows.push(extra(P('通知网页补交完整目录','查不到快照时返回 428，旧接口不支持指纹时也可能返回 422')),
     extra(P('用原触发标识重新提交并校验权限','补交同一份目录，保留用户输入和原始参数')));
   if(state!=='hit')rows.push(P('登记或复用完整目录快照','按目录内容比对，关联本次任务'));
   if(state==='lost'){
     rows.push(extra(P('网页没收到回包，按聊天和触发标识查单','支架和指定 CD 在特定超时下会再等 2 秒和 4 秒复查。')));
     if(flow.lookup==='unknown'){
       rows.push(X('等待原任务状态','查询失败只重查，不能据此重复提交。任务可能已经开始。'));
       paint('intake',rows);
       return false;
     }
     if(flow.lookup==='absent')rows.push(extra(P('确认没有入队，重新提交','沿用原始输入和触发标识，重新校验权限。')));
   }
   rows.push(state==='lost'&&flow.lookup==='found'?P('任务已经入队，接回原事件流','复用已有任务，不再提交。'):
     P('用户消息和任务一起入队','同一触发标识用于识别重试'));
   rows.push(P('Worker 领取任务，恢复运行输入','核对完整目录，载入项目上下文，再进入第 02 段'));
 }
 paint('intake',rows);
 return !['denied','bad'].includes(state);
}
function safety(){
 const {guard,verdict,recheck}=flow;
 const reuse=guard==='callback'||guard==='option';
 switches('guard','这次收到的是什么？',[
   ['new','新需求'],['text','补充文字'],['option','只选已有选项'],['callback','工具回调']
 ],guard,'safety');
 switches('verdict',reuse?'原任务的授权是否有效？':'审核和授权结果如何？',reuse?
   [['allow','授权有效'],['blocked','缺少授权']]:
   [['allow','放行'],['ask','范围不清'],['deny','拒绝'],['retry','审核异常'],['blocked','授权不足']],verdict,'safety');
 switches('recheck','再次审核的结果如何？',verdict==='retry'?
   [['pass','重试通过'],['stop','仍然失败']]:[],recheck,'safety');
 const rows=[];
 if(reuse){
   rows.push(P(guard==='option'?'用户只选了已有选项':'工具返回原任务的执行结果','没有新文字或修改后的选项说明，程序直接核对原授权，跳过轻量审核模型。'));
 }else{
   rows.push(P(guard==='text'?'收到用户补充的文字或修改的选项说明':'收到新的用户需求','整理本轮输入、附件和可操作的资源范围。'),
     M('判断用户意图与操作范围','区分咨询、查看、编辑、新建等。轻量审核单独计时，不增加 Agent 规划轮次。','轻量审核模型'));
   if(verdict==='retry')rows.push(extra(M('再审核一次','超时、调用异常或结果格式无效时，剩余时间允许则最多再试一次。','轻量审核模型')));
 }
 if(verdict==='ask')rows.push(X('暂停，先确认操作对象','本轮不调用制作工具。用户补充文字后，从第 02 段重新审核。'));
 else if(verdict==='deny')rows.push(X('拒绝本次请求','不进入规划，也不执行制作。'));
 else if(verdict==='retry'&&recheck==='stop')rows.push(X('仍未取得有效审核结果','本轮结束，不启动规划或制作。'));
 else if(verdict==='blocked')rows.push(X('没有可用的操作授权','程序拦截本次操作，后续步骤停止。'));
 else rows.push(reuse?P('核对原授权，继续原任务','保留已确认的操作范围，进入第 03 段。'):
   P('绑定本轮授权，限制可用操作','放行后进入第 03 段。后续每次调用工具仍需遵守授权范围。'));
 paint('safety',rows);
 return verdict==='allow'||(verdict==='retry'&&recheck==='pass');
}
function planning({mode,cdFirst}){
 const resume=flow.guard==='callback';
 switches('cdplan','抽拉式 CD 首轮计划如何处理？',cdFirst?[
   ['single','一份有效计划'],['merge','两份相同计划'],['invalid','冲突或无效'],['general','未确认空项目']
 ]:[],flow.cdplan,'planner');
 const narrowed=cdFirst&&flow.cdplan!=='general';
 const state=resume?'callback':narrowed?'ready':flow.intent;
 switches('intent','这一轮遇到什么情况？追问和空答以手机壳为例。',resume||narrowed?[]:intentOptions,state,'planner');
 switches('recovery','重试结果如何？',state==='error'?
   [['pass','重试通过'],['stop','仍然失败']]:[],flow.recovery,'planner');
 const rows=[];
 if(resume)rows.push(P('按原调用标识登记网页回执','将工具执行结果交回正在执行的任务。'));
 else rows.push(P('装入历史、技能和可用工具','按需预载卡片、立牌、抽拉式 CD、支架或手机壳规格。'));
 if(state==='limit'){
   rows.push(X('预算检查未通过','在处理待办和下一轮规划之前停止，保留已有成果。'));
   paint('planner',rows);
   return false;
 }
 rows.push(P('调度器先查预算，再看有无授权待办','按做同款 → 多制品 → 已绑定单件的顺序检查。需要规划时再检查步数。'));
 if(narrowed){
   const merged=flow.cdplan==='merge',invalid=flow.cdplan==='invalid';
   rows.push(P('首轮只开放制品计划写入工具','空项目首次文字新建，意图、授权和目录均符合条件。只提供 project_plan_write。'),
     A('提交一件抽拉式 CD 的制作计划',invalid?'本例返回的计划冲突或格式不合规。':merged?'本例同一轮返回两份相同的计划。':'同时确定单件目标和方形封面创意。','Agent · 首次规划'));
   if(invalid){
     rows.push(X('计划校验失败，停止本次新建','参数冲突、缺失或无效时不写入计划，不生图，也不上版。'));
     paint('planner',rows);
     return false;
   }
   if(merged)rows.push(extra(P('逐项比对，合并相同的计划','两份参数完全一致，只保留一次写入。无需 Agent 再规划。')));
   rows.push(P('校验单件目标和封面要求','校验通过后只写入一次计划。第 04 段展示匹配结果。'));
 }else if(resume){
   rows.push(P('沿用已确认的项目计划','有授权的固定步骤就继续执行，否则再请 Agent 决定。第 04 段可查看这份计划采用了什么规则。'));
 }else{
   if(state==='ask')rows.push(extra(P('先询问缺失的选项','例如手机壳缺机型。符合预设提问条件时，程序可以先问用户。')),
     B('等待用户选择，再恢复本轮','纯选项可沿用已有授权，自由文字需要再审核。此处演示用户提交选项。','halt','暂停 · 用户补充后继续'));
   const action=mode==='edit'?'定位已有制品和要改的部分':mode==='remix'?'确认做同款范围与原版':'选择品类、款式、工艺和设计面';
   const question={spec:'决定补读规格',consult:'根据已有信息回答问题',promise:'给出文字承诺，尚未调用制作工具',error:'未能返回有效动作'};
   rows.push(A(question[state]||action,'根据用户要求、项目状态和可用工具选择动作','Agent · 首次规划'));
   if(state==='error'){
     rows.push(extra(P('检测到可恢复的规划错误','记录连续失败次数，达到上限或错误不可恢复时立即停止。')));
     if(flow.recovery==='stop'){
       rows.push(extra(A('第二次尝试仍未返回动作','带上上一轮错误继续规划')),
         extra(A('第三次尝试仍失败','本例连续失败达到默认上限')),X('停止本轮，报告规划失败','没有取得有效计划，未进入制作。'));
       paint('planner',rows);
       return false;
     }
     rows.push(extra(A('重新规划并返回有效动作',action)));
   }
   if(state==='consult'){
     rows.push(X('发出答复，结束本轮','本次只咨询，没有创建制品。切换到制作需求可继续查看第 04 段。'));
     paint('planner',rows);
     return false;
   }
   if(state==='spec')rows.push(extra(P('读取缺失的款式规格','把尺寸、可印面与限制交回调度器')),extra(A('根据补充的信息确定目标','读取规格是程序操作，决定采用哪一款需要模型。')));
   if(state==='promise')rows.push(extra(P('检查明确的手机壳制作要求','本例触发手机壳的空答纠正，其他请求没有这项通用保证。')),
     extra(A('改为调用制作工具','本例重新规划后提交计划。若只有文字回复，仍不能算已交付。')));
   if(state==='fix')rows.push(extra(P('拒绝不合规的计划','例如参数、来源或授权范围不符，暂不启动制作')),extra(A('根据校验错误修正参数','缺少必要信息时也可能转为询问用户')));
   rows.push(mode==='guide'?Q('以下仅推演规划款规则','此目录记录没有可确认的实际制作任务。'):
     mode==='edit'||mode==='remix'?P('核对已有计划和可操作范围','复用有效目标。需要改计划时先校验并保存。'):
     P('校验并保存项目计划','project_plan_write · 核对目标、来源、尺寸和授权，通过后才匹配制作规则'));
 }
 paint('planner',rows);
 return true;
}

const fixedKinds={
 'acrylic-vinyl-slider':[['theme','文字主题 · 新建封面'],['square','已确认的上传方图'],['ref','参考图或另有创作要求']],
 'acrylic-phone-grip':[['photo','照片抠出一个主体'],['new','文字创作新图案'],['alpha','直接使用透明图']],
 'acrylic-multi-insert-standee':[['normal','标准装配 · 多个独立插片'],['special','插片互相依赖或底座也要印图']],
 'two-image-flip':[['dual','正面变图 + 背面固定图'],['single','只做正面两帧']],
 'acrylic-keychain':[['normal','新建 · 空白背面或同图'],['different','新建 · 双面异图'],['remix','做同款 · 已授权模板']],
 'acrylic-standee':[['normal','新建 · 单插立牌'],['remix','做同款 · 已授权模板']]
};
const phones=[['text','纯文字 · 新建整背插画'],['extend','单张上传 · 保留主体并延展背景'],['photos','照片排版 · 1 至 5 张'],['keep','原图直放 · 禁止改图']];
const faces=[['dual','双面 · 正反两张独立画稿'],['single','仅正面或双面同图']];
function choicesFor(rec){
 const c=rec[7],id=rec[8],flow=rec[10];
 const options=c==='phone-case'&&id.startsWith('hard-shell-')?phones:
   flow==='flat-card'?faces:fixedKinds[id]||[['normal','新建制品 · 按款式规格制作']];
 if(rec[3]==='planned'||byID.get(c+'/'+id)[3]==='planned')return [['guide','规划款 · 仅推演制作规则']];
 if(c==='ppt'||c==='document')return [...options,['edit','编辑已有文件']];
 return [...options,['edit','编辑已有制品'],['multi','同一需求新建多件制品']];
}
const option=(v,t)=>{const o=node('option',t);o.value=v;return o};
for(const [id,title] of Object.entries(cats)){
 cat.append(option(id,title+' · '+records.filter(r=>r[0]===id).length));
}
function chooseProduct(id){
 const rows=records.filter(r=>r[0]===cat.value);
 product.replaceChildren();
 for(const [maturity,label] of Object.entries(statusName)){
   const group=node('optgroup');
   group.label=label;
   const groupRows=rows.filter(r=>r[3]===maturity);
   groupRows.sort((a,b)=>Number(a[8]!==a[1])-Number(b[8]!==b[1]));
   for(const row of groupRows)group.append(option(row[1],row[2]));
   if(groupRows.length)product.append(group);
 }
 const pref={'phone-case':'hard-shell-iphone-17-pro-max',merchandise:'acrylic-phone-grip','event-material':'truss-backdrop',card:'custom'}[cat.value];
 const want=rows.find(r=>r[1]===id)||rows.find(r=>r[1]===pref);
 if(want)product.value=want[1];
 else product.selectedIndex=0;
}
const current=()=>byID.get(cat.value+'/'+product.value);
function chooseScene(value){
 const list=choicesFor(current());
 scene.replaceChildren(...list.map(r=>option(...r)));
 scene.value=list.some(r=>r[0]===value)?value:list[0][0];
 scene.disabled=list.length===1;
}
const examples=[
 ['merchandise/acrylic-vinyl-slider','① 精确款式','抽拉式 CD','theme'],
 ['merchandise/button-badge-44','② 品类入口','44 mm 吧唧','normal'],
 ['canvas-bag/canvas-tote','③ 目录默认','帆布袋 · 托特包','normal']
];
function context(){
 const rec=current(),target=byID.get(rec[7]+'/'+rec[8]),mode=scene.value;
 const [c,id,,,,,,,,layer,wid,hook]=target;
 const single=id==='two-image-flip'&&mode==='single';
 const eligible=!!hook&&['extend','photo','square','theme','normal','dual'].includes(mode);
 const auto=mode==='remix'||(eligible&&flow.grant==='yes');
 const brief=auto&&['normal','dual'].includes(mode);
 const digital=['ppt','document'].includes(c);
 const phone=c==='phone-case'&&id.startsWith('hard-shell-');
 const batch=mode==='multi'&&(wid==='flat-card'||id==='two-image-flip'||
    (['phone-case','event-material','coaster','image-poster'].includes(c)&&!target[4].includes('、'))||id==='ceramic-mug-11oz');
 const cdFirst=id==='acrylic-vinyl-slider'&&mode==='theme'&&auto&&flow.guard==='new';
 return {rec,target,mode,c,id,layer,wid,single,eligible,auto,brief,digital,phone,batch,cdFirst};
}
function route(ctx){
 const {rec,target,mode,c,id,layer,wid,single,eligible,auto,brief,digital}=ctx;
 const [src,sku,name,state]=rec;
 const redirected=c!==src||id!==sku;
 const scope=mode==='edit'?'编辑现有内容':mode==='multi'?'多件制作':mode==='remix'?'做同款':mode==='guide'?'规划款 · 仅规则推演':'新建并装配';
 const example=examples.find(([path,,,m])=>path===src+'/'+sku&&mode===m);
 switches('examples','选一个实际款式，对比三条路径',examples,example?.[0],'route');
 switches('grant','这次能否交给程序接着做？',eligible?[
   ['yes','满足自动执行条件'],['no','自动流程未启用']
 ]:[],flow.grant,'route');
 el('selection').textContent=statusName[state]+' · '+scope+'　/　'+(redirected?'实际款式为 '+target[2]:target[4]);
 const rows=[];
 const label=target[2].split('（')[0];
 let path,what;
 if(redirected)rows.push(P('转到目录指定的实际款式',name.split('（')[0]+' → '+label,'程序 · '+src+' / '+sku));
 rows.push(Q(label,c+' / '+id));
 if(mode==='remix'){
   path='沿用已授权的做同款模板';
   what='版本、母版和可替换图层一致时，程序直接接手已授权步骤。';
   rows.push(P('核对模板版本和可替换图层','沿用已有目标，做同款待办优先于普通单件流程'));
 }else if(mode==='edit'){
   path='沿用现有制品';
   what='接下来由 Agent 选择编辑工具。只有更新计划时才重新匹配。';
   rows.push(P('读取原制品与母版标识','保留已有规格和不在修改范围内的内容'));
 }else{
   if(single){
     path='特殊工艺优先 → 正面双帧';
     rows.push(P('识别到光栅卡只做正面两帧','先于常规查表，直接用 lenticular-front-pair 规则，背面留空'));
   }else{
     const exact=layer==='精确款式',category=layer==='品类入口';
     path=exact?'① 精确款式命中':category?'① 未中 → ② 品类入口命中':'① ② 均未中 → ③ 目录默认';
     rows.push(P(exact?'① 找到这款的专属规则':'① 没有这款的专属规则',
       exact?'品类和款式 ID 同时匹配。采用「'+label+'」的规则，跳过第 ②、③ 步。':'改用品类 ID 查找，保留原款式和规格。','程序查表 · 精确款式'));
     if(!exact)rows.push(P(category?'② 找到「'+cats[c]+'」的共用规则':'② 这个品类也没有共用规则',
       category?'用这类制品的制作方法，仍按「'+label+'」的规格制作。跳过第 ③ 步。':'继续检查已确认的目录规格。','程序查表 · 品类入口'));
     if(!exact&&!category)rows.push(P('③ 采用目录中的通用制作规则','按「'+label+'」的规格和已有工具处理，不替换为别的款式。','程序匹配 · 目录默认'));
     rows.push(P('把规则和目标面写进计划回执',wid+' · '+target[4],'程序自动 · '+layer));
   }
   if(mode==='guide'){
     what='这里只能推演规则。即使命中，规划款也没有可确认的制作或下单结果。';
     rows.push(X('规划款，停在规则说明','第 05 段只展示这款的设计要求，不调用制作工具。'));
   }else if(mode==='multi'){
     what='进入多件流程。Agent 先按件安排画稿，程序跟踪各件进度。';
     rows.push(P('优先处理整份多制品计划','逐件记录目标、设计面和来源，单件专属流程不抢先执行。'));
   }else if(auto){
     what=brief?'Agent 再思考一轮，提交整组画稿要求。随后程序接手生图和装配。':
        mode==='square'?'程序直接用已确认的方图上版，跳过生图。':mode==='theme'?'程序按计划里的创意生图、上版并核验。这个过程无需再问 Agent。':
        mode==='extend'?'程序自动适配照片、放到手机壳并核验。':'程序自动抠图、上版和切边。';
     rows.push(P(brief?'已授权，先等 Agent 提交画稿要求':'已具备素材或创意，程序直接接手',
       '本例是单件新建，目标面、来源和装配权限符合本款条件。','程序自动 · 检查执行条件'));
   }else{
     what=digital?'接下来由 Agent 组织内容并选择文件工具。':
       layer==='品类入口'?'Agent 按「'+cats[c]+'」共用规则选工具，程序仍使用这款的实际规格。':
       layer==='目录默认'?'没有专属或品类规则，Agent 直接按目录中的「'+target[4]+'」规格选工具。':
       '接下来由 Agent 按规格选择工具，程序负责执行。';
     rows.push(P('把制作要求交给 Agent',eligible?'本例未启用自动流程，保留已保存的计划和成果。':
       target[11]?'本次需求不满足整段自动执行的条件。':'这条规则提供制作说明，没有对应的单件自动执行步骤。','程序自动 · 检查执行条件'));
   }
 }
 readout(ctx,path,what);
 paint('route',rows);
 el('next').textContent=mode==='guide'?'↓ 看这款的设计要求':'↓ 看这款如何制作';
 el('title').textContent=(mode==='guide'?'规则推演 · ':'制作与保存 · ')+label;
}

const special={
 'acrylic-standee':['单插立牌 · 插片和底座','制作插片透明图，保留底座设计','贴合轮廓生成刀线和插榫，核对底座对应插槽'],
 'acrylic-keychain':['单件挂件 · 先正面后背面','按选定工艺制作透明正面，保留挂件配件','从已上版正面取轮廓与挂孔，检查刀线和白墨'],
 'acrylic-keychain-set':['多件挂件 · 按部件 ID 分工','各设计件独立出图。连接环只用于装配','逐件核对刀线、孔位、背图和连接关系'],
 'acrylic-cutout':['异形亚克力板','生成或复用透明主体，保持连通轮廓','按已放置图案检查轮廓、边距和白墨'],
 'acrylic-photo-stand':['亚克力相框立牌','背板与各个窗口框分别制作透明图','按部件叠放，核对真实开窗、底座与插接'],
 'acrylic-magnetic-dress-up':['磁吸换装立牌','身体与服装分件设计，按穿戴区域对齐','区分插接和磁吸，检查各件轮廓及连接'],
 'acrylic-split-photo-stick':['分体打卡棒','只设计头部，保留透明手柄和固定按扣','核对头部图层次序、手柄孔和连接点'],
 'acrylic-spring-shaker':['弹簧摇摇乐','制作主体图案，保留金属弹簧支撑','按图案取轮廓，检查支撑和主体位置'],
 'ceramic-mug-11oz':['杯身环绕画面','按供应商展开尺寸制作连续的平面图','核对接缝、杯把位置和已保存的环绕面'],
 'die-cut-sticker':['全切模切贴纸','确认材质和边缘效果，制作主体图并保留边距','贴合轮廓生成全切刀线，核对底材和贴纸边缘'],
 'sticker-sheet-a5':['半切贴纸整版','准备各贴纸图案与底纸版面','分别核对单枚半切轮廓与整版边界'],
 'folding-card':['贺卡或请柬 · 展开纸张','按展开纸面的正反面分别设计，使用已有折线模板','检查折线、裁边安全区和折后各面方向'],
 'layered-cut-paper':['多层纸浮雕','按实际层 ID 分层制图，层数已含背板','逐层核对镂空、层序、厚度、间距和保存状态'],
 'tuck-box':['插盖盒 · 展开结构','取得展开图、几何校验值和拟合目标，再生成展开画稿','检查刀线、折线、面板归属和装配方向'],
 'acrylic-block':['亚克力砖','按实际印刷面准备平面图案','核对图案朝向与材质显示'],
 'acrylic-clear-card':['亚克力透卡','按设计面安排印色与透明区域','检查透明留空和正反图案'],
 'acrylic-epoxy-fridge-magnet':['异形滴胶冰箱贴','按规格处理正面图案和边界','检查成品外形与图案边缘'],
 'acrylic-rocking-standee':['摇摇乐立牌','依据立牌结构安排角色图案','检查活动结构和可见范围'],
 'acrylic-shaker-charm':['流沙摇摇乐挂件','按挂件印刷面保留透明和活动区域','检查前后图层与挂件结构']
};
const byCategory={
 'phone-case':['手机壳模板','保留目标机型的真实可印区域','检查背面图案和开孔位置'],
 'merchandise':['按周边规格处理','按该款部件、工艺和实际设计面准备图案','核对印刷面、图案范围和必要配件'],
 'card':['纸卡印刷','按纸张、工艺与实际设计面排版','检查裁切安全区及所需面'],
 'coaster':['杯垫 · 形状与基材','按圆形或方形版面准备图案，匹配对应材质','检查可印区与边缘'],
 'fridge-magnet':['亚克力冰箱贴','按所选厚度和外形准备正面画稿','核对图稿、所需切割层和独立白墨层'],
 'origami':['折纸 · 纸面与折线','按真实展开纸面构图，保留程序定义的折叠结构','核对折线、图面和折叠后的朝向'],
 'packaging':['包装展开模板','使用所选包装的结构模板与设计面，沿折线排版','检查刀模、折线和各印刷面的位置'],
 'image-poster':['海报版面','按画幅、文字层次和目标单位制作，必要时生成素材','检查尺寸、裁边或数字画面，再按要求导出'],
 'event-material':['活动物料','确定实际物料与成品尺寸，按所需画面排版','核对可见区、文字和最终版面'],
 'canvas-bag':['帆布袋','读取袋型与正背面规格，按要求准备图案','检查实际选面和图案边距'],
 'canvas-art':['帆布装饰画','按画幅和画面比例裁排原图或新图','核对画幅方向与四边显示'],
 'square-cushion':['方形抱枕','按所选尺寸准备所需正背面图案','核对方形边界和各面方向'],
 'shaped-cushion':['异形抱枕','读取尺寸和轮廓要求，按面摆放主体','核对外轮廓与正背面对齐'],
 'photo-doll':['照片玩偶','保留所选高度与骨架款式，按面准备照片图案','检查主体方向和可印范围'],
 'paper-relief':['纸雕分层','逐层准备图案并保留背板归属','核对层数和镂空关系'],
 'lenticular-card':['正面两帧与背面工艺','按翻转方向分别准备两幅对齐画面','检查实际印刷面和双图对位']
};
function description(t){
 const [c,id,n]=t;
 if(id.includes('badge-'))return ['圆形徽章 · '+n,'匹配直径、材质和设计参考，按圆形安全区构图','核对主体、边缘包覆和所选工艺'];
 if(id==='digital-poster')return ['数字海报 · 像素尺寸','按屏幕比例排图和文字，保留指定输出格式','检查画面像素及导出文件'];
 return special[id]||byCategory[c];
}
// The host may own assembly without owning the creative decision that precedes it.
function production(ctx){
 const {target,mode,c,id,auto,phone,digital,batch,wid}=ctx;
 const [,,name,,face,kind,unit]=target;
 const spec=face+' · '+(kind==='固定'?'固定规格':'按所选参数')+' · '+unit;
 const general=description(target);
 const steps=[];
 const add=(...xs)=>steps.push(...xs);
 const exception=flow.exception;
 const workOptions=choicesFor(current());
 switches('work','切换这款的制作需求',workOptions.length>1?workOptions:[],mode,'exec');
 const variations=mode==='guide'?[['none','设计要求'],['inspect','核对项目']]:
    mode==='theme'&&auto?[['none','文件列表命中'],['exact','列表未命中，按路径取图']]:
    mode==='text'?[['none','已预读原画'],['read','需补读原画']]:
    mode==='photo'&&auto?[['none','一次抠出'],['retry','未识别到主体']]:
    mode==='photos'?[['none','单张照片'],['many','多张拼贴']]:
    digital?[['none','一次通过'],['revise','需要修订']]:
    mode==='multi'?[['none','各面齐全'],['missing','部分缺图']]:
    mode==='edit'?[['none','只改位置或参数'],['change','需生成新画稿']]:
    mode==='extend'?[['none','需要扩图'],['fit','直接适配']]:
    !auto&&mode==='normal'&&id!=='acrylic-multi-insert-standee'?[['none','需要新画稿'],['use','已有可用图']]:[];
 switches('exception',mode==='guide'?'查看规划规则':'本例的制作条件',variations,exception,'exec');
 if(mode==='guide'){
   add(Q(general[0],spec),Q(exception==='inspect'?'可用后需核对什么？':'这款有什么设计要求？',general[exception==='inspect'?2:1]),
     X('仅推演，未执行制作','选正式款或测试款，查看实际工具调用与交付核验路径。'));
   paint('exec',steps);
   return;
 }
 if(digital){
   const slides=c==='ppt';
   add(P(slides?'取得演示文稿画幅与页数':unit==='mm'?'读取印刷纸张、方向与分页要求':'读取屏幕页面规格',spec),
    A(mode==='edit'?'定位要修改的页面':slides?'规划大纲与各页结构':'整理正文、章节与版式','本例使用已有资料和素材，决定调用哪些文件工具。'),
    P(slides?'工具写入可编辑的幻灯片':'工具写入内容与排版','保留可编辑对象和页面结构，保存并按要求导出'));
   if(exception==='revise')add(extra(P('返回排版检查结果','例如发现文字溢出或分页异常')),extra(A('选择需要修改的页面和内容','根据检查结果提交修订')),extra(P('修改并重新导出','保留其他已完成页面')));
   paint('exec',steps);
   return;
 }
 let place='把画稿放到指定制品和设计面';
 let original=true,parallel=false;
 if(mode==='remix'){
   add(P('挂载已授权的原版','复核版本、母版和允许替换的图层'),M('重绘指定图层','使用模板允许的素材和本次替换内容'));
 }else if(mode==='multi'){
   add(P('拆分待办并跟踪每件制品的各个设计面',name+' · '+spec),
       A('分别安排需要的画稿','按单件规格选工具，保留已完成的面。下方只展开其中一件。'),
       M('为当前缺图的设计面制作画稿','其余制品按各自的面与来源处理'));
   if(exception==='missing')add(extra(P('比对待办清单，发现部分面缺图','没有进展时最多提醒 2 次，仍不齐则报告缺项')),
      extra(A('只补缺失的画稿','避免重复处理已完成的面')),extra(M('生成所缺画稿','本例补齐后继续')));
   place=batch?'按已确认的来源分批上版，每批最多 6 个面':'按部件和结构分别装配';
 }else if(mode==='edit'){
   original=exception==='change';
   add(P('取得当前母版和版本',phone?'机型和镜头孔位保持不变':spec),
     A('选定要修改的图层和工具',original?'本例需要一张新图':'只改指定位置或参数，跳过生图，保留其余内容'));
   if(original)add(M('制作替换画稿','仅更改用户指定的区域'));
   place='在原制品上写回指定改动';
 }else if(phone){
   add(P('按机型取得背面模板',name.split(' · ').pop()+' · 镜头、闪光灯和传感器的孔位由模板决定'));
   if(mode==='extend'){
     add(auto?P('按授权请求单图适配','限首轮单机型、单背面，保留主体并延展背景，无附加改稿任务'):
       A('选择单图适配工具','指定保留原图主体并延展背景'));
     add(P('自动检查主体与镜头避让','case_layout = auto · 返回的适配方式决定是否需要扩图'));
     if(exception!=='fit')add(M('按模板延展背景','保留原图主体，避开镜头区域'));
   }else if(mode==='photos'){
     add(A('选择照片排版工具','按原顺序传入 1 至 5 张照片，使用自动排版'),
       exception==='many'?P('按组合构图拼贴','合并排版，避免逐张扩图'):P('单图适配','本例直接留边避让镜头，无需生成新图'));
   }else if(mode==='keep'){
     original=false;
     add(P('核对现有图源和模板可见范围','原图直放，跳过生图与改图'));
   }else{
     add(A('要求制品生图工具绘制背面','指定真实机型和 back 背面，主体与文字避开开孔'),
       M('生成一张连续背面插画',(sizes[id]?'普通插画候选 '+sizes[id]+' px。':'')+'开孔由机型模板处理'));
   }
   place='将画稿放在背面，套用真实机型孔位';
 }else if(id==='acrylic-phone-grip'){
   if(mode==='photo'){
     add(auto?P('定位本次上传的照片和主体','单件新建，主体明确，来源是尚未抠图的照片'):A('选择照片和抠图主体','用本次上传的照片提取单一主体'),
       M('从照片中提取透明主体','保留头发、耳朵等主体细节','抠图模型'));
     if(exception==='retry'&&auto)add(extra(P('未得到任何蒙版，检查重试资格','仅对符合条件的整物识别换一次同义类别')),
       extra(M('再提取一次主体','本例第二次成功。仍无法确定时需请用户确认。','抠图模型')));
   }else if(mode==='alpha'){
     original=false;
     add(P('保留已有透明图','复用确认过的透明素材，跳过抠图和生图'));
   }else add(A('选择透明图案的创作方式','指定单个连通主体与透明背景'),M('生成透明图案','供顶盖正面使用'));
   place='将透明图案放到顶盖正面';
 }else if(id==='acrylic-vinyl-slider'){
   if(ctx.cdFirst&&flow.cdplan!=='general')add(P('本轮只允许生图和上版各执行一次','程序核对制品、执行阶段和调用标识。重复调用会被拦截，不能确认原任务状态时也不自动重做。'));
   if(mode==='square'){
     original=false;
     add(P('复用用户已经确认的方图','核对持久化图源，不重新生图'));
   }else{
     add(auto?P('用计划中的封面要求直接调用生图','首次单件新建，建计划时已提交完整封面创意 sliding_cd_prompt'):
       A('确定共用封面的画稿要求',mode==='ref'?'结合参考图选择创作方式。本例需要新图。':'根据主题安排生图，操作在已授权范围内。'),
       M('生成一张 1∶1 共用插画','主体留在中央圆形裁切区内'));
   }
   place='上版共用封面，联动背盖和唱片圆裁';
 }else if(wid==='flat-card'){
   add(P('取得纸张、尺寸和印刷面',id==='zhongyun-photocard'?'核对纸膜组合与小卡方向':'保留卡片预设与正背方向'));
   if(mode==='dual'){
     parallel=true;
     add(A('一次提交正面和背面的创意','two_sided_artwork · 两张独立画稿'),
       [M('生成正面','正面构图与文案','图像模型 · 并行 A'),M('生成背面','独立背面画稿','图像模型 · 并行 B')]);
     place='批量放入同一卡片的正反两面';
   }else add(A('确定只生成一张图','仅正面时背面留白，同图印刷时复用'),M('生成所需的原画','无需第二份独立画稿'));
 }else if(id==='two-image-flip'){
   parallel=true;
   add(P('确定翻转方向、画幅和圆角','正面两帧需要对齐主体位置'));
   if(mode==='dual'){
     add(A('一次提交三份画面说明','artwork_set · 正面 A、B 和固定背面'),
       [M('生成正面 A','为 B 提供对位参考','图像模型 · 并行'),M('生成背面','独立静态画稿','图像模型 · 并行')]);
   }else add(A('安排制作正面第一帧','仅制作正面两帧，保留空白背面'),M('生成正面 A','保存第一帧供对位参考'),
      A('选择用 A 作为第二帧的参考','根据已保存的 A 安排下一次生图'));
   add(M('参考 A 生成正面 B','B 依赖 A 的结果，不能独立并行'));
   place=mode==='dual'?'批量装配 A、B 与背面':'批量放入正面 A、B 两帧';
 }else if(id==='acrylic-multi-insert-standee'){
   parallel=true;
   add(P('读取插片 ID、数量与底座结构','保持前后层次与间距'),
     mode==='normal'?A('一次提交各片的画稿要求','insert_artwork · 每片一张透明图，标准底座不印图'):
       A('按设计依赖安排画稿顺序','前后图相互依赖或底座也要印图时，按结果继续规划'),
     M('按插片制作透明原图',mode==='normal'?'独立插片可以并行生成':'依赖前图时逐张处理，可能重复规划和生图'));
   place='按插片 ID 放入同一母版';
 }else{
   original=exception!=='use';
   add(P(general[0],spec),A(original?'按规格选择画稿工具':'选择已确认的原画',general[1]));
   if(original)add(M('制作所需的图案','此例需要新图。多部件分别保留来源。'));
   if(id==='tuck-box')add(A('选择展开图拟合工具','按结构校验值指定拟合目标'),P('拟合到展开刀模','执行 tool_dieline_fit，通过检查再合成'));
   if(id==='layered-cut-paper')place='按 layer_id 写入各层图案';
   if(id==='acrylic-keychain-set')place='按部件 ID 分别放入正背图层';
   if(c==='image-poster'||c==='event-material')place='写入指定画面，保留可编辑内容';
 }
 if(original)add(P('保存画稿，登记来源和目标','核对尺寸、项目路径与保存结果。原画已保存，制品还没有上版。'));
 if(phone&&mode==='text'){
   if(exception==='read')add(extra(A('预读未命中，选择补读原画','需要时一并请求加载画布工具')),extra(P('读出原画和画布工具信息','工具回执交给下一轮规划，无需重新生图')));
   else add(P('预读已保存的原画并加载画布工具','符合条件的单件首次文字新建可省去一次主动读图'));
   add(A('检查原画与孔位，决定上版','核对主体、文字、边缘和镜头区域。本例检查通过。'));
 }else if(!auto&&!batch&&!(mode==='edit'&&!original)){
   add(A('根据已有结果选择上版工具','确认来源、目标面与操作范围，再交给程序执行'));
 }
 add(P(place,parallel||batch?'按面提交，部分成功时保留已完成项。':'检查工具参数和本轮授权，向网页发送画布命令。',auto||batch?'程序自动 · 按授权继续':'程序执行 · Agent 已选工具'));
 if(mode==='theme'&&auto){
   add(P('网页在项目文件列表中查找生成的方图',exception==='exact'?'暂时查不到文件，保留原来的图源路径。':'命中列表，直接读取本次生成的封面。'));
   if(exception==='exact')add(extra(P('用当前项目的准确路径取图','取得签名后下载并核验同一张 PNG，不重复生图或上版。')));
   add(P('装配预览，保存母版并记录版本','画布可先显示完整 3D 成品，收到保存回执后再确认交付。'));
 }else add(P('网页领取命令，尝试写入母版与版本','可核实的已有图源优先在云端复用，无法复用时按需写入图片数据。'));
 paint('exec',steps);
}

function receipt(ctx){
 const {mode,target,digital,auto,batch,phone,id,wid}=ctx;
 const state=flow.result;
 const options=digital?[['ok','文件已保存'],['failed','写入失败']]:
   [['ok','保存成功'],['running','仍在执行'],['lost','回执丢失'],['failed','写入失败']];
 switches('result',digital?'文件工具返回什么结果？':'网页上版后，收到什么回执？',options,state,'receipt');
 const rows=[];
 if(state==='failed'){
   rows.push(P('收到明确的写入失败结果','记录错误，保留已保存的原画和其他成果。'),
    extra(A('检查原有成果，判断能否恢复','本例无法继续，告知未完成项，避免盲目重做。')),
    X('写入失败，没有确认交付','本次到此结束。可切换回成功回执，查看交付核验。'));
   paint('receipt',rows);
   return false;
 }
 if(state==='running'){
   rows.push(P('任务已受理，尚未保存','running · 保留任务号，不重复生图或提交上版。'));
   if(!auto&&!batch)rows.push(extra(A('根据返回状态选择查单工具','没有自动续办时，Agent 需判断下一步。')));
   rows.push(extra(P('按原任务号查询状态',auto||batch?
     '本例自动查询后拿到保存结果。单次上版最多查 '+(mode==='remix'?'12':'30')+' 次，超限转核查。':
     '本例一次查到结果。持续运行时，后续可能还需 Agent 决定是否再查。')));
 }
 if(state==='lost')rows.push(extra(P('核对已执行的网页命令','本例本地保留了回执，用原调用标识补交。无法确认时先查母版，不重复写入。')));
 rows.push(P(digital?'登记文件与导出结果':'按原调用标识登记保存回执',digital?'记录文件路径、格式和可访问性。':'读取实际保存的制品、版本与设计面，恢复调度。'));
 const specific=description(target);
 if(mode==='multi')rows.push(P('逐件比对计划与实际保存的面','确认所有必需面，保留已完成项。挂件要核对来源和刀线。'));
 else if(mode==='edit'||digital)rows.push(Q('交付时检查',digital?'页序、版式、目标文件和导出结果':'指定内容已更新，其他图层与原版一致'));
 else if(mode==='remix')rows.push(P('更新刀线和必要的白墨','核对已授权版本的保存结果'));
 else if(phone)rows.push(P('画布载入背面与 3D 预览','普通预览贴图长边 1536 px，原画独立保留。需核对边缘和镜头避让。'));
 else if(id==='acrylic-phone-grip'||id==='acrylic-multi-insert-standee'){
   const grip=id==='acrylic-phone-grip';
   if(!auto)rows.push(A('选择所需切边和检查工具','根据已保存图案处理，已有切边结果不重复执行'));
   rows.push(P(grip?'沿顶盖轮廓切边，保留透明边':'逐片生成轮廓和插榫，匹配底座插槽',
      grip?'无挂孔，核对切边和白墨。授权允许时可与上版一并完成。':'核对白墨与装配关系，生成带图案的 3D 预览。'));
 }else if(id==='acrylic-vinyl-slider')rows.push(Q('交付时检查','封套与背盖共用方图，唱片从中心圆裁，装配和版本已保存。'));
 else if(wid==='flat-card'||id==='two-image-flip')rows.push(Q('交付时检查',id==='two-image-flip'?'逐帧核对画面来源和对位，打样时另验翻转效果。':'确认各印刷面的来源、方向与版本。'));
 else{
   if(id==='acrylic-keychain'){
     if(mode==='different')rows.push(extra(A('根据已保存的正面准备独立背图','沿用正面刀线与挂孔')),extra(M('绘制独立背面','按正面轮廓匹配')),
       extra(A('确认背面来源，决定写入','保留正面和已有孔位')),extra(P('上版并登记背面回执','核对两个设计面')));
     else rows.push(P('按工艺处理背面','空白背面不再出图，同图背面由已保存正面派生。'));
   }
   rows.push(Q('交付时检查',specific[2]));
 }
 paint('receipt',rows);
 return true;
}
function finish(ctx){
 const {auto,digital,id}=ctx;
 const direct=auto&&id!=='acrylic-multi-insert-standee';
 const state=flow.outcome;
 const options=[['verified','证据齐全'],['recover','需补查'],['claim','完成声明缺证据']];
 if(direct)options.push(['more','还有额外要求']);
 switches('outcome','收到保存结果后，能确认交付吗？',options,state,'end');
 const rows=[P('汇总工具回执与用户要求',digital?'核对文件、页数、格式和要求的导出物。':
   '比对目标制品、必需设计面、图源与保存版本。仅有原画或部分回执还不够。')];
 if(state==='recover')rows.push(extra(A('发现缺项，选择核查工具','先查现有结果，避免重复生图或上版')),
   extra(P('补读保存结果','本例取得缺少的证据，无法恢复时需报告未完成项。')));
 if(state==='more')rows.push(extra(A('继续安排未完成的附加任务','例如用户还要求查看预览，不能直接发送固定回复。')),extra(P('执行附加工具，返回结果','本例已取得要求的预览。')));
 if(state==='claim'){
   rows.push(A('拟回复已完成，但证据不足','本例有部分保存回执，仍缺用户要求的交付结果。'),
     extra(P('检查完成声明，提示核实','触发相应检查时最多提醒 2 次。部分提醒用尽后，仍可能返回文字。')),
     extra(A('根据已有证据修正答复','本例说明缺少的结果，没有补齐交付。')),
     P('记录运行状态，网页展示答复','即使运行显示 succeeded，也只说明本轮正常结束。'),
     X('未确认完整交付','文字答复、原画或部分保存结果都不能单独证明完成。'));
 }else{
   if(direct&&state==='verified')rows.push(P('程序直接回复已核实的结果','授权仍有效、语言受支持且没有额外待办，可以省去收尾的规划轮次。'));
   else rows.push(A('根据核实结果组织最终回复',id==='acrylic-multi-insert-standee'&&auto?'自动装配结束后，将核查结果交给 Agent 汇报。':'确认要求已经满足，说明用户可查看的成果。'));
   rows.push(P('记录运行状态，网页更新对话','succeeded 表示运行正常结束。是否交付还要看实际保存结果。'),
     P(digital?'文件已交付':'制品已交付',digital?'用户能打开已保存或导出的目标文件。':'已确认所需设计面和保存版本，用户能打开画布成品。下单和生产另行验收。','核验通过'));
 }
 paint('end',rows);
}

const sizes={"hard-shell-iphone-17":"992 × 2080","hard-shell-iphone-17-pro":"992 × 2064","hard-shell-iphone-17-pro-max":"992 × 2080","hard-shell-iphone-air":"992 × 2064","hard-shell-iphone-16":"1008 × 2080","hard-shell-iphone-16-pro":"992 × 2080","hard-shell-iphone-16-pro-max":"976 × 2048","hard-shell-iphone-16-plus":"992 × 2048","hard-shell-iphone-15":"1008 × 2080","hard-shell-iphone-15-pro":"992 × 2064","hard-shell-iphone-15-pro-max":"992 × 2064","hard-shell-iphone-14":"1008 × 2064","hard-shell-iphone-14-pro":"992 × 2048","hard-shell-iphone-14-pro-max":"992 × 2048","hard-shell-iphone-13":"1008 × 2064","hard-shell-iphone-13-pro":"1008 × 2064","hard-shell-iphone-13-pro-max":"1008 × 2080","hard-shell-iphone-12":"1008 × 2064","hard-shell-iphone-12-pro":"1008 × 2064","hard-shell-iphone-12-pro-max":"1008 × 2080","hard-shell-iphone-11":"1040 × 2064"};
function render(){
 const ctx=context();
 const full=!el('shared').hidden;
 root.querySelectorAll('.readout,.count').forEach(n=>n.remove());
 const admitted=!full||intake(ctx);
 el('safety-section').hidden=!admitted;
 const authorized=admitted&&(!full||safety());
 el('planning').hidden=!authorized;
 const continuing=authorized&&(!full||planning(ctx));
 el('jump').hidden=!continuing;
 document.getElementById('products').hidden=!continuing;
 document.getElementById('production').hidden=!continuing;
 el('delivery').hidden=true;
 if(!continuing)return;
 route(ctx);
 production(ctx);
 el('result').hidden=el('receipt').hidden=ctx.mode==='guide';
 if(ctx.mode==='guide'||!receipt(ctx))return;
 el('delivery').hidden=false;
 finish(ctx);
}
function loadExample(path,mode){
 const [c,id]=path.split('/');
 cat.value=c;
 chooseProduct(id);
 chooseScene(mode);
}
function selectRoute(){
 Object.assign(flow,{grant:'yes',cdplan:'single',exception:'none',result:'ok',outcome:'verified'});
 const {id,mode,phone}=context();
 if(id!=='acrylic-phone-grip'&&!['remix','square'].includes(mode)&&['hit','miss','bad'].includes(flow.entry))flow.entry='full';
 if(['promise','ask'].includes(flow.intent)&&(!phone||mode!=='text'))flow.intent='ready';
 if(flow.intent==='ask')flow.exception='read';
}
function changeCondition(group,key){
 if(group==='examples'){
   loadExample(key,examples.find(e=>e[0]===key)[3]);
   selectRoute();
 }else if(group==='work'){
   chooseScene(key);
   selectRoute();
 }else if(group==='entry'){
   flow.entry=key;
   if(['hit','miss','bad'].includes(key)){
     loadExample('merchandise/acrylic-phone-grip','photo');
     selectRoute();
   }
 }else if(group==='guard'){
   Object.assign(flow,{guard:key,verdict:'allow',recheck:'pass'});
 }else if(group==='intent'){
   flow.intent=key;
   if(['ask','promise'].includes(key)){
     loadExample('phone-case/hard-shell-iphone-17-pro-max','text');
     selectRoute();
   }
 }else{
   flow[group]=key;
   if(group==='grant')flow.exception='none';
   if(group==='grant'||group==='result')flow.outcome='verified';
 }
}
function update(anchor,key){
 // A different product can also change the height of earlier sections.
 const y=anchor.getBoundingClientRect().top;
 render();
 if(key){
   const active=Array.from(anchor.querySelectorAll('button')).find(b=>b.dataset.key===key);
   active?.focus({preventScroll:true});
 }
 const delta=anchor.getBoundingClientRect().top-y;
 if(Math.abs(delta)>1)window.scrollBy({top:delta,behavior:'instant'});
 save();
}
root.addEventListener('click',event=>{
 const button=event.target.closest('button[data-key]');
 if(!button)return;
 const anchor=button.closest('.condition').parentElement;
 const key=button.dataset.key;
 changeCondition(anchor.id.slice(3),key);
 update(anchor,key);
});
function focusProduct(value){
 el('shared').hidden=value;
 el('focus').setAttribute('aria-pressed',String(value));
 el('focus').textContent=value?'返回全流程':'按制品查看';
 el('short').textContent=value?'制品分派 → 制作 → 交付':'接单 → 安全 → 规划 → 匹配 → 制作 → 交付';
}
el('focus').addEventListener('click',()=>{
 focusProduct(!el('shared').hidden);
 render();
 save();
});
// Only store the selected route and disclosure state on this device.
const storageKey='useit-flow-v11073';
function save(){
 if(root.classList.contains('is-replay'))return;
 const state={category:cat.value,product:product.value,mode:scene.value,
   focus:el('shared').hidden,sections:Array.from(root.querySelectorAll('details')).map(d=>d.open)};
 try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}
}
let restoring=false;
function restore(state){
 const s=state||{};
 const valid=byID.get(s.category+'/'+s.product);
 cat.value=valid?valid[0]:'phone-case';
 chooseProduct(valid?valid[1]:'hard-shell-iphone-17-pro-max');
 chooseScene(valid?s.mode:null);
 const states=Array.isArray(s.sections)?s.sections.slice():[];
 if(states.length===4)states.splice(1,0,true); // Restore the former chapter order with safety open.
 if(states.length===5)states.splice(3,0,true,true); // Matching and production used to be fixed sections.
 restoring=true;
 focusProduct(state?.focus===true);
 root.querySelectorAll('details').forEach((d,i)=>{if(typeof states[i]==='boolean')d.open=states[i]});
 render();
 requestAnimationFrame(()=>{restoring=false;graphs.forEach(fn=>fn())});
}
cat.addEventListener('change',()=>{chooseProduct();chooseScene();selectRoute();update(cat)});
product.addEventListener('change',()=>{chooseScene(scene.value);selectRoute();update(product)});
scene.addEventListener('change',()=>{selectRoute();update(scene)});
root.querySelectorAll('details').forEach(d=>{
 d.addEventListener('toggle',()=>{if(d.open)graphs.forEach(fn=>fn())});
 d.querySelector('summary').addEventListener('click',()=>requestAnimationFrame(()=>{if(!restoring)save()}));
});
let remembered;
try{remembered=JSON.parse(localStorage.getItem(storageKey))}catch{}
restore(remembered);
function revealSection(hash){
 if(hash==='#products'||hash==='#production')document.getElementById(hash.slice(1)).open=true;
}
root.addEventListener('click',event=>{
 const link=event.target.closest('a[href^="#"]');
 if(link)revealSection(link.hash);
});
window.addEventListener('hashchange',()=>revealSection(location.hash));
revealSection(location.hash);
function showCDPlan(merged,exactPath){
 focusProduct(false);
 loadExample('merchandise/acrylic-vinyl-slider','theme');
 selectRoute();
 Object.assign(flow,{entry:'full',guard:'new',verdict:'allow',intent:'ready',
   cdplan:merged?'merge':'single',exception:exactPath?'exact':'none'});
 el('planning').open=true;
 render();
 save();
 requestAnimationFrame(()=>el('cdplan').scrollIntoView({block:'center',behavior:'instant'}));
}
window.mountUseitReplays?.({root,el,node,paint,graphs,observer,byID,showCDPlan,explainChoices});
})();
