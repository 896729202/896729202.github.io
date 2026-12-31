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
const B=(t,s='',k='common',f='',back=null,out=true)=>({t,s,k,f,back,out});
const A=(t,s,f='')=>B(t,s,'agent',f);
const P=(t,s,f='')=>B(t,s,'item',f);
const R=(t,s,f='',back=null,out=false)=>B(t,s,'again',f||'↺ 条件追加',back,out);
const X=(t,s,f='')=>B(t,s,'halt',f,null,false);
const Q=(t,s='')=>B(t,s,'common question');
const graphs=new Map();
function paint(id,rows){
 const host=el(id);
 const lines=document.createElementNS('http://www.w3.org/2000/svg','svg');
 lines.setAttribute('class','links');
 lines.setAttribute('aria-hidden','true');
 host.replaceChildren(lines);
 const shapes=rows.map(row=>{
   const entries=Array.isArray(row)?row:[row];
   const div=node('div',null,'rowline'+(entries.length>1?' fork':'')+(entries.length>2?' triple':''));
   host.append(div);
   return entries.map(unit=>{
     const box=node('div',null,'unit '+unit.k);
     if(unit.f)box.append(node('span',unit.f,'flag'));
     box.append(node('strong',unit.t));
     if(unit.s)box.append(node('small',unit.s));
     div.append(box);
     return {...unit,box};
   });
 });
 function draw(){
   const base=host.getBoundingClientRect();
   if(!base.width||!base.height)return;
   const W=base.width;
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
     unit.l=b.left-base.left;
     unit.r=b.right-base.left;
     unit.y=(unit.top+unit.bottom)/2;
   });
   const gray='var(--wire)',orange='var(--c2)';
   for(let i=1;i<shapes.length;i++){
     const from=shapes[i-1].filter(a=>a.out);
     const to=shapes[i];
     from.forEach(a=>to.forEach(b=>{
       const y=a.bottom+0.3,y2=b.top-1,mid=(y+y2)/2,dist=b.x-a.x;
       const m=Math.sign(dist),r=Math.min(7,Math.abs(dist)/2,(mid-y)/1.65);
       const dashed=b.k.includes('again')||b.k.includes('inactive');
       const ink=b.k.includes('again')?orange:b.k.includes('halt')?'var(--c4)':gray;
       const start='M'+a.x+' '+y;
       const d=Math.abs(dist)<1?start+' V'+y2:start+' V'+(mid-r)+' q0 '+r+' '+(r*m)+' '+r+' H'+(b.x-m*r)+' q'+(r*m)+' 0 '+(r*m)+' '+r+' V'+y2;
       path(d,ink,dashed);
       path('M'+(b.x-3.4)+' '+(y2-4)+' l3.4 4 3.4 -4',ink);
     }));
     to.forEach((u,j)=>{
       if(!u.back)return;
       const dest=shapes.flat().find(a=>a.id===u.back);
       if(!dest)return;
       const right=j!==0||to.length===1,side=right?1:-1;
       const rail=right?W-5:5;
       const x=right?u.r:u.l,xf=right?dest.r+1:dest.l-1;
       const y=u.y,yf=dest.y,r=Math.min(8,Math.abs(rail-x)*.68);
       path('M'+x+' '+y+' H'+(rail-side*r)+' q'+(side*r)+' 0 '+(side*r)+' '+(-r)+' V'+(yf+r)+' q0 '+(-r)+' '+(-side*r)+' '+(-r)+' H'+xf,orange,true);
       path('M'+(xf+side*4)+' '+(yf-3.4)+' L'+xf+' '+yf+' l'+(side*4)+' 3.4',orange);
     });
   }
 }
 graphs.set(host,draw);draw();
}
const mark=(id,b)=>({...b,id});
const observer=new ResizeObserver(entries=>entries.forEach(e=>graphs.get(e.target)?.()));
for(const g of root.querySelectorAll('.diagram'))observer.observe(g);

function common(){
 paint('intake',[
  B('用户发送制作需求','文字、参考图、已有制品或画布选区'),
  B('网页准备项目、聊天与本次附件','固定消息标识和目录快照，附上项目状态与客户端能力'),
  Q('这次请求能先只发目录指纹吗？','仅限 staging 的特定入口，并且要满足复用条件'),
  [B('提交完整目录','常规手机壳、文字制 CD 等','common','常规路径'),A('提交指纹与用户校验信息','消息含“气囊支架”、已确认的 CD 方图或预热的做同款等','符合条件')],
  mark('auth',B('后端核实身份、项目与聊天权限','无权限就拒绝接单。目录命中也要校验本次请求')),
  [B('登记或复用同内容快照','完整目录按内容入库','common','收到完整目录'),A('核实快照和用户凭据','命中后读取原目录，校验损坏则拒绝','收到指纹')],
  mark('admit',Q('已取得有效的完整目录吗？')),
  [B('用户消息与任务一起入队','同一触发标识用于识别重试','common','是'),R('网页补交原始完整目录','缺少快照时按 428 补交。旧接口返回 422 也会回退。快照损坏 409 则停止','↺ 入队前补发','auth')],
  mark('claim',B('Worker 领取任务，恢复完整目录','校验内容，恢复运行输入与项目上下文')),
 ]);
 paint('planner',[
  mark('review',A('审核本轮意图与资源范围','区分咨询、查看、编辑、新建、做同款等','轻量模型 · 新用户输入')),
  [A('按审核结果限制可用操作','不明确时要求澄清，越权时停止','审核有效'),R('重新审核，最多追加 1 次','调用异常、超时或格式无效。仍失败就停止','↺ 审核模型','review')],
  A('载入历史、项目计划、技能和可用工具','提供目录摘要，按条件预载卡片、立牌、抽拉式 CD、支架和手机壳规格'),
  mark('dispatch',Q('调度器有可以直接续办的任务吗？','每次先检查预算和步数。到上限就停止')),
  [A('检查是否需要先问用户','缺机型或贴纸选项时，可先提问再调用规划模型','没有待办'),{...P('按优先级处理已授权步骤','做同款 → 多制品 → 已绑定单件。直接接续第 04 段','有待办 · 跳过本次选品'),out:false}],
  mark('model',A('规划模型选择下一步动作','结合需求、附件、计划和工具回执，决定选品、调用工具、提问或答复','Agent 决策')),
  [A('新建或更新制品计划','选择品类、款式、工艺、设计面和操作范围。只咨询时直接答复','制作请求'),R('读规格、追问或纠正空答','缺信息时补读或询问。明确要做手机壳却只回复承诺时，可触发重新规划','↺ 再调规划模型','model')],
  mark('plan',A('校验并写入当前项目计划','project_plan_write · 校验选品、来源、尺寸和授权范围')),
  [A('锁定本次目标制品','解析目录别名，取得实际品类和款式','写入成功'),R('交给模型修正后再校验','参数或范围不符时先修正或追问。未通过不启动该工作流','↺ 校验未通过','plan')],
 ]);
}
function extra(id,title,contents){
 const box=node('details',null,'sources');
 box.append(node('summary',title,'flow-toggle text-small'));
 const flow=node('div',null,'diagram');flow.id='uf-'+id+'-extra';
 box.append(flow);el(id).after(box);
 paint(id+'-extra',contents);
 observer.observe(flow);
}
common();
extra('intake','提交超时或回包丢失时的查单分支',[
 mark('lookup',B('网页按聊天和触发标识核对任务','请求超时或回包不完整时，先查是否已经入队')),
 [B('接回原任务与事件流','继续等已有结果','common','查到已有任务'),R('查询错误只继续查询','确认未入队才重发。支架和指定 CD 请求在特定超时下再等 2 秒和 4 秒复查','↺ 未确认','lookup')]
]);
extra('planner','回调、仅咨询和规划异常的分支',[
 mark('resume',A('恢复 Agent 会话','区分新消息、用户答复和网页工具回调')),
 [A('用户补充信息','自由文字重新审核，纯选项可沿用原授权','答复提问'),A('登记工具结果','按原调用标识续办，普通工具回调不重新审核意图','网页回执')],
 mark('infer',A('回到调度器，按需再调规划模型','有待办先继续工具，没有待办才需要新的规划决策')),
 [X('给出答复，结束本轮','仅咨询或查看时不创建新制品','无需新建'),R('带原因重新规划','标题式短句最多重试 1 次。连续规划错误默认最多 3 次尝试，不可恢复错误直接停止','↺ 可恢复异常','infer')]
]);
extra('planner','工具执行后，什么时候会再调一次模型？',[
  mark('runAction',A('校验动作、参数与本轮权限','模型选择工具或系统按授权发起动作。并行调用先核对全部动作')),
  [A('在 Agent 内执行','读规格、调用图像模型、登记素材等。工具完成后写入结果','内部工具'),B('暂停并发出网页命令','网页领取命令、执行并回传。已执行的命令优先补交原回执','common','画布等客户端工具')],
  mark('againGate',Q('工具结果回到调度器','判断是否结束、等待，或继续处理')),
  [R('执行下一个固定动作','自动装配、轮询或回复。可跳过这轮规划模型','↺ 有授权待办','runAction'),R('再调规划模型','结合最新工具结果继续选动作，或准备答复。只在需要时再调用生图工具','↺ 仍需判断','runAction')],
]);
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
const registration=['精确款式','品类入口','目录默认'];
function route(rec,target,mode){
 const [c,id,name,state,,,unit,tc,tid,layer,wid,hasAuto]=rec;
 const redirected=c!==tc||id!==tid;
 const singleFlip=tid==='two-image-flip'&&mode==='single';
 const effective=singleFlip?'lenticular-front-pair':wid;
 const active=registration.indexOf(layer);
 const scope=mode==='edit'?'编辑现有内容':mode==='multi'?'多件制作':mode==='remix'?'做同款':mode==='guide'?'规划款 · 仅规则推演':'新建并装配';
 const print=target[4]||'按模板读取';
 const hint=mode==='remix'?'预热版本满足条件时可提交指纹':tid==='acrylic-phone-grip'?'消息含“气囊支架”时可提交指纹':mode==='square'?'指定单张 CD 方图可提交指纹':'通常提交完整目录';
 el('selection').textContent=statusName[state]+' · '+scope+'　/　'+hint;
 const arr=[];
 if(redirected)arr.push(B('重定向到实际款式',cats[c]+' / '+name.split('（')[0]+' → '+cats[tc]+' / '+target[2],'item','来源 · '+c+' / '+id));
 arr.push(Q(target[2],tc+' / '+tid));
 if(mode==='remix'){
    arr.push(P('核对已授权的做同款模板','版本、制品、原母版和可替换图层匹配时，由调度器优先接手','已有有效计划 · 走专用续办'));
 }else if(mode==='edit'){
    arr.push(A('复用已有制品和母版','保留原 ID、尺寸和未修改的图层。只有更新计划才重新分派'));
 }else if(singleFlip){
    arr.push(P('光栅单面工艺优先','lenticular-front-pair · 单面双帧直接走专用规则','先于常规款式匹配'));
 }else{
    arr.push(A('按顺序查找，命中即停止','先检查特殊工艺，再按品类 ID 和款式 ID 查注册表'));
    arr.push(registration.map((l,i)=>B(l,i===active?'已命中':i<active?'未命中':'无需再查',i===active?'item':'common inactive',['①','②','③'][i],null,i===active)));
    arr.push(P('绑定制作规则 · '+statusName[target[3]],effective+'　·　'+print,'目标工作流'));
 }
 if(mode==='guide')arr.push(X('当前目标属于规划款','下方仅显示规则和设计面，不代表可以实际制作或下单','可用性待确认'));
 else if(mode==='multi')arr.push(A('按整份计划跟踪每件制品和每个面','多件流程优先于单件自动步骤。逐件保留型号、来源和进度'));
 else if(mode==='edit'||mode==='remix'){}
 else if(hasAuto&&!singleFlip){
   const fixed=['extend','photo','square','theme','normal','dual'].includes(mode);
   arr.push(Q('能按固定步骤自动续办吗？','检查是否为单件新建、装配范围已授权、目标面与本款条件匹配'));
   arr.push([B('系统接续约定步骤','没有待办时再回规划模型',fixed?'item':'common inactive',fixed?'✓ 本例满足条件时':'符合时',null,fixed),
    B('模型逐步调工具','每步根据结果决定下一步',fixed?'common inactive':'agent',fixed?'其余情况':'✓ 本例路径',null,!fixed)]);
 }
 else arr.push(A('由规划模型逐步选择工具','读取该款真实规格。单件没有登记自动续办流程'));
 paint('route',arr);
 el('title').textContent='制作与保存 · '+target[2].split(' · ')[0];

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
function productNodes(target,mode){
 const [c,id,name,maturity,face,kind,unit]=target;
 const steps=[],post=[];
 const add=(...n)=>steps.push(...n);
 const after=(...n)=>post.push(...n);
 const host=(t,s)=>P(t,s,'满足授权条件 · 系统自动接续');
 const decide=(t,s)=>A(t,s,'规划模型决定下一步');
 const isPhone=c==='phone-case'&&id.startsWith('hard-shell-');
 const isFile=c==='document'||c==='ppt';
 const general=description(target);
 let batch=false,auto=false,source=true,customPlace='';
 const geometry=face+' · '+(kind==='固定'?'固定规格':'按所选参数')+' · '+unit;
 if(mode==='guide'){
   if(isPhone)add(P('按目录查机型模板','固定背面、相机结构和开孔。不可用的机型不替换成其他机型'));
   else add(P(general[0],geometry),P('可能使用的制作规则',general[1]),P('需要核对的项目',general[2]));
   return steps;
 }
 if(isFile){
   const slides=c==='ppt';
   add(P(slides?'锁定演示文稿尺寸与页数':unit==='mm'?'确定印刷纸张、方向和分页':'确定屏幕页面和数字格式',geometry),
    mark('file',decide(mode==='edit'?'读取原文件，定位需要修改的内容':slides?'设计大纲与每页结构':'整理正文、章节与版式','按需读取资料、制作配图或使用已有素材')),
    P(slides?'写入可编辑的幻灯片':'写入文档内容与排版',slides?'保留文字、图形和图片对象':'保留可编辑内容和页面结构'),
    A('保存文件，按要求导出','沿用文档或演示文稿工具链'),
    [P('核验文件与内容',slides?'检查页序、文字溢出和导出结果':'检查分页、版式和目标文件','符合要求'),R('修订并重新导出','仅处理有问题的页面或文件','↺ 校验未通过','file')]);
   return steps;
 }
 if(mode==='remix'){
   auto=true;
   add(host('挂载已授权的原版','复核版本、母版和可替换图层。条件不符则保留普通流程'),
    P('按原版结构重绘指定图层','只使用授权版本允许的素材和本次替换内容'));
   after(P('更新刀线和必要的白墨','核验保存结果，再确认该版本制品完成'));
 }else if(mode==='multi'){
   const direct=target[10]==='flat-card'||id==='two-image-flip'||(['phone-case','event-material','coaster','image-poster'].includes(c)&&!face.includes('、'))||id==='ceramic-mug-11oz';
   add(A('按制品和设计面拆分任务','同一份有效计划，按件登记待完成面。未明确制作范围时先补计划'),
     P('当前项 · '+name,geometry),
     decide('分别准备每件需要的画稿','登记来源和实际设计面，已保存的画稿保留'));
   if(direct){
    add(P('对可自动定位的面分批上版','授权有效且面与来源明确，每批最多 6 个面。其余由规划模型处理'));
    batch=true;
   }else add(P('按部件或结构分别装配',general?general[1]:'按当前制品的装配规则处理'));
   after(mark('counts',A('逐件核销已保存的设计面','部分成功保留已完成项。挂件还要核对来源和刀线证据')),
     [P('完成清单','所需设计面都有回执','全部确认'),R('只补缺失的面与工艺','无进展最多提醒 2 次，仍不齐则报告未完成项','↺ 仍有缺项','counts')]);
 }else if(mode==='edit'){
   source=false;
   add(A('检查当前母版与项目版本','定位指定图层、设计面和素材，保留其他内容'),
    P('依本款规格修改目标区域',isPhone?'保留机型与相机孔位，只更换指定图案或参数':id==='acrylic-phone-grip'?'替换正面目标图层，重算轮廓和白墨':geometry),
    decide('按改动类型调用工具','换图时保存新图，改工艺或位置可跳过生图，保留已有成果'));
   customPlace='在原制品上写回指定改动';
   after(P('对照原版核查','确认改动生效、未选区域保留、版本已更新'));
 }else if(isPhone){
   const size=sizes[id];
   add(P('锁定机型、工艺和背面模板',name.split(' · ').pop()+' · 机型决定镜头、闪光灯和传感器的孔位'));
   if(mode==='extend'){
     auto=true;
     add(host('单张原图，保留主体并扩展背景','限首轮单机型、单背面、明确要求保留并扩图，且没有附加改稿任务'),
       P('自动适配相机区域','case_layout = auto · 按返回的实际模式保留主体，必要时延展背景'));
   }else if(mode==='photos'){
     add(decide('按原顺序传入 1 至 5 张照片','case_layout = auto · 检查照片类型与排版方式'),
       [P('单图适配','避让镜头，按需要留边或延展背景','一张'),P('按组合构图','合并排版，避免逐张扩图','多张')]);
   }else if(mode==='keep'){
     source=false;
     add(P('沿用用户指定的原图','不改图、不调用生图。先检查原图在模板中的可见区域'));
   }else{
     add(decide('调用制品生图工具','tool_product_image_gen · 指定当前制品和 back 背面'),
       P('生成一张连续背面插画',(size?'普通插画默认候选 '+size+' px。':'按机型确定比例。')+'人脸与文字避开孔位','图像模型'));
   }
   customPlace='把图放在背面，套用真实机型孔位';
   after(P('核对背面、边缘与镜头避让','保存后画布提供实时 3D。普通预览贴图长边 1536 px，原画独立保留'));
 }else if(id==='acrylic-phone-grip'){
   if(mode==='photo'){
     auto=true;
     add(host('确定本次照片和抠图主体','新建单件、主体明确、当前上传未抠图。否则交回规划模型处理'),
       mark('matte',P('从照片中提取透明主体','使用选中的上传图，保留头发、耳朵等主体细节')),
       [P('保存透明图案','使用抠图结果的项目路径','成功'),R('符合条件可换同义类别再试一次','仅限未发现任何蒙版的特定整物识别。仍不清楚则询问用户','↺ 抠图工具','matte')]);
   }else if(mode==='alpha'){
     source=false;add(P('保留已有透明图','直接使用已确认的透明素材，跳过抠图和生图'));
   }else add(decide('制作一张透明图案','生成单个连通主体，保持透明底'));
   customPlace='放到顶盖正面，按图案切一片';
   after(P('核对切边、白墨和透明边','无挂孔。允许时上版与切边合并，否则再单独切边。检查已保存顶盖'));
 }else if(id==='acrylic-vinyl-slider'){
   if(mode==='square'){
     auto=true;source=false;
     add(host('确认上传方图对应本次封面','复用已持久化的方图，无需再生成封面'));
   }else if(mode==='theme'){
     auto=true;
     add(host('建计划时同时提交完整封面创意','符合首轮单件条件才用 sliding_cd_prompt，省掉单独安排生图的规划回合'),
       P('系统调用一次生图','生成一张 1∶1 共用插画，主体保留在圆裁区域内'));
   }else add(decide('根据参考图准备共用封面','有附件或额外任务时，由规划模型决定如何使用已有素材或创作'));
   customPlace='上版共用封面，联动背盖和唱片圆裁';
   after(P('核对同一图源和装配状态','检查共用方图、唱片裁切和保存版本'));
 }else if(target[10]==='flat-card'){
   add(P('读取纸张、尺寸与单双面印刷要求',id==='zhongyun-photocard'?'核对所选纸膜组合与小卡方向':'保持所选卡片预设和正背方向'));
   if(mode==='dual'){
      batch=auto=true;
      add(decide('一次提交两份创意','两面独立画稿，使用 two_sided_artwork'),
         [P('生成正面','正面文案与构图','并行 A'),P('生成背面','背面文案与构图','并行 B')]);
      customPlace='批量放入同一卡片的正反两面';
      after(P('逐面核对两个独立来源与版本','需要整张新卡、有效计划和正反两面装配授权'));
   }else add(decide('只制作需要的原图','仅正面保留空白背面。同图按指定工艺复用，不触发双图并行'));
 }else if(id==='two-image-flip'){
   add(P('确定翻转方向、画幅和圆角','正面两帧保持构图、位置和主体一致'));
   batch=true;
   if(mode==='dual'){
     auto=true;
     add(decide('一次提交三份画面说明','artwork_set · A、B、静态背面'),
       [P('生成正面 A','作为 B 的对位参考','并行'),P('生成固定背面','背面为独立静态画稿','并行')],
       P('以已生成的 A 为参考制作 B','A → B 存在依赖，不能把两帧独立并发'));
   }else add(decide('先生成正面 A','保存第一帧'),P('参考 A 生成正面 B','分别使用 frame-a 和 frame-b，背面留空'));
   customPlace=mode==='dual'?'批量装配 A、B 与静态背面':'批量放入正面 A、B 两帧';
   after(P('逐帧验证保存回执','核对画面归属和对位。打样时另验实际翻转效果'));
 }else if(id==='acrylic-multi-insert-standee'){
   batch=true;
   add(P('读取插片数、插片 ID 和底座几何','按各插片的真实中心、前后层次与间距构图'));
   if(mode==='normal'){
     auto=true;
     add(decide('一次提交所有独立插片的画稿要求','insert_artwork · 每片一个透明原图，标准底座不印图'));
   }else add(decide('按依赖逐步准备画稿','依赖前图、印刷底座或特殊工艺时，由规划模型安排先后'));
   customPlace='按插片 ID 放入同一母版';
   after(P('逐片生成轮廓与插榫，匹配底座插槽','检查每片白墨与装配关系'),
         P(mode==='normal'?'生成带图案的 3D 预览并检查':'按需求查看装配或输出预览','核对遮挡和摆放，保留各片独立来源'));
 }else{
   add(P(general[0],geometry),decide('准备设计稿与目标位置',general[1]));
   if(id==='tuck-box')add(P('将原画拟合到展开刀模','校验几何和构图指引，执行 tool_dieline_fit，通过拟合检查再合成'));
   if(id==='layered-cut-paper')customPlace='按 layer_id 写入各层图案';
   if(id==='acrylic-keychain-set')customPlace='按部件 ID 分别放入正背图层';
   if(c==='image-poster'||c==='event-material')customPlace='写入指定画面，保留可编辑内容';
   after(P('核对本款特有的结构和画面',general[2]));
   if(id==='acrylic-keychain'){
     if(mode==='different')after(R('按已保存的正面刀线与孔位制作背面','独立背图需再处理、上版及核验背面','↺ 另一面',null,true));
     else after(P('处理背面','空白背面不再出图，同图背面由已保存正面派生'));
   }
 }
 if(source)add(A('保存并登记所需原画','新图先检查尺寸、来源和保存结果，再关联到目标制品。使用既有素材时核对原有来源'));
 if(isPhone&&mode==='text'){
   add(mark('art',Q('已把保存的原画送回模型审查吗？','单件首次文字新建且符合条件时，预读原画并加载画布工具')),
     [A('模型查看原画和孔位','检查文字、主体、边缘和镜头区域','预读命中'),R('补读原图或加载画布工具','工具结果回到下一次规划，需要时再确认构图','↺ 未命中','art')]);
 }
 if(mode==='multi'||mode==='edit'||!auto){
    add(mark('tools',A('规划模型根据工具回执决定下一步','调度器先检查自动待办，再按需调用模型。可用的工具受本轮权限约束')),
      [B('发出画布指令','使用已确认的原图或指定内容','common','准备就绪'),R('补读、检查或修正参数','补充工具回执后再做决策。只有需要新图时才再次生图','↺ 额外规划回合','tools')]);
 }else{
    add(P('系统按授权接续固定步骤','条件失效、任务变更或出现额外工作时交回规划模型，不重复执行已有结果'));
 }
 add(A(customPlace||'将画稿放入指定制品与设计面',mode==='edit'?'网页接收编辑指令，保留原有文件与目标关系':batch?'按面提交，逐项核验。部分成功时保留成功项':'通过上版或对应编辑工具提交，网页领取执行指令'),
   B('网页执行命令，写入母版与版本记录','可验证的已有图源优先在云端复制。无法复用时按需写入图片数据'),
   mark('receipt',Q('网页返回了什么结果？','命令结果按原请求号回传，Agent 恢复执行')),
   [A('读取真实保存回执','失败、冲突或编号丢失时先检查已保存母版','已返回结果'),R('只查原上版任务的状态','running 只表示已受理。'+(mode==='remix'?'此做同款流程单次上版最多查 12 次。':auto||mode==='multi'?'自动流程最多查 30 次，超限转核查。':'按原任务号核对，不重复上版或生图。'),'↺ 仍在执行','receipt')],
   ...post);
 return steps;
}

function finish(target,mode){
 const digital=['document','ppt'].includes(target[0]);
 const verify=digital?'检查文件、页数、格式和导出结果':'确认目标制品、必需设计面、图片来源、保存版本与可见性';
 let list;
 if(mode==='guide'){
   list=[X('规划款推演到此结束','当前没有可据此确认的实际交付结果')];
 }else{
   list=[
    mark('judge',A('汇总本轮交付证据',verify,'按本次请求核验')),
    [P('记录已确认的结果',digital?'可访问的目标文件与相关导出物':'已保存的制品母版及要求的附加结果','证据齐全'),
     R('按问题补查或补做','检查原图登记、缺失面、写回或工具回执。无法恢复时说明未完成项','↺ 可恢复缺项','judge')],
    mark('reply',A('准备最终回复，检查完成声明','系统能直接回复时可跳过一次规划。其余由模型汇总回执')),
    [B('返回结果或明确失败项','用户可查看已经确认的成果','common','答复可发送'),
     R('提示模型核实后再答','写入证据与完成声明冲突时最多提醒 2 次。部分提醒用尽后仍可能返回文字','↺ 声明缺少依据','reply')],
    B('后端记录运行终态，网页更新对话','运行状态 succeeded 表示任务正常结束。实际交付另看保存或文件回执'),
    [P(digital?'文件已交付':'制品已交付',digital?'打开已保存或已导出的目标文件':'查看画布成品与可用预览，生产验收另计','有实际交付证据'),
     X('未确认完整交付','仅有文字、原画、部分成功或未完成回执','证据不足')]
   ];
 }
 paint('end',list);
}
const sizes={"hard-shell-iphone-17":"992 × 2080","hard-shell-iphone-17-pro":"992 × 2064","hard-shell-iphone-17-pro-max":"992 × 2080","hard-shell-iphone-air":"992 × 2064","hard-shell-iphone-16":"1008 × 2080","hard-shell-iphone-16-pro":"992 × 2080","hard-shell-iphone-16-pro-max":"976 × 2048","hard-shell-iphone-16-plus":"992 × 2048","hard-shell-iphone-15":"1008 × 2080","hard-shell-iphone-15-pro":"992 × 2064","hard-shell-iphone-15-pro-max":"992 × 2064","hard-shell-iphone-14":"1008 × 2064","hard-shell-iphone-14-pro":"992 × 2048","hard-shell-iphone-14-pro-max":"992 × 2048","hard-shell-iphone-13":"1008 × 2064","hard-shell-iphone-13-pro":"1008 × 2064","hard-shell-iphone-13-pro-max":"1008 × 2080","hard-shell-iphone-12":"1008 × 2064","hard-shell-iphone-12-pro":"1008 × 2064","hard-shell-iphone-12-pro-max":"1008 × 2080","hard-shell-iphone-11":"1040 × 2064"};
function render(){
 const rec=current(),target=byID.get(rec[7]+'/'+rec[8]),mode=scene.value;
 route(rec,target,mode);
 paint('exec',productNodes(target,mode));
 finish(target,mode);
}
function focusProduct(value){
 el('shared').hidden=value;
 el('focus').setAttribute('aria-pressed',String(value));
 el('focus').textContent=value?'返回全流程':'按制品查看';
 el('short').textContent=value?'制品分派 → 制作 → 交付':'接单 → 选品 → 制作 → 交付';
 if(!value)graphs.forEach(fn=>fn());
}
el('focus').addEventListener('click',()=>{focusProduct(!el('shared').hidden);save()});
// Only store the selected route and disclosure state on this device.
const storageKey='useit-flow-v11073';
function save(){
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
 const states=state?.sections;
 restoring=true;
 focusProduct(state?.focus===true);
 if(Array.isArray(states))root.querySelectorAll('details').forEach((d,i)=>{if(typeof states[i]==='boolean')d.open=states[i]});
 render();
 requestAnimationFrame(()=>{restoring=false;graphs.forEach(fn=>fn())});
}
cat.addEventListener('change',()=>{chooseProduct();chooseScene();render();save()});
product.addEventListener('change',()=>{chooseScene(scene.value);render();save()});
scene.addEventListener('change',()=>{render();save()});
root.querySelectorAll('details').forEach(d=>{
 d.addEventListener('toggle',()=>{if(d.open)graphs.forEach(fn=>fn())});
 d.querySelector('summary').addEventListener('click',()=>requestAnimationFrame(()=>{if(!restoring)save()}));
});
let remembered;
try{remembered=JSON.parse(localStorage.getItem(storageKey))}catch{}
restore(remembered);
})();
