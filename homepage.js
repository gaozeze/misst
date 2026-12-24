(async function(){
// Merge the PPT supplement into earlier cloud records once, leaving custom edits intact.
function applyShowcase(data){
 if(data.content.showcaseEdition>=2)return
 const changes={"b65292e75e68":{"title":["船舶行为建模与异常识别","船舶行为建模与异常行为检测"],"body":["利用船舶自动识别系统（AIS）记录的历史航迹，分析桥区水域的典型通航路径。结合航迹的局部变化与连续运动特征，识别追越、偏离航道等行为。","一艘船突然减速，可能是在避让，也可能是受到前船拥堵影响。团队把船舶航迹放回具体的航道和交通环境中，分析桥区水域的非安全行为。"],"detail":[null,"【从航迹中提取行为】\n船舶自动识别系统（AIS）记录船位、航速和航向。团队先对不等时间间隔的记录进行自适应插值，再利用密度聚类算法 DBSCAN 找出经常出现的通航路径。结合流速、能见度、航道边界和桥梁净空，判断船舶的运动变化发生在怎样的环境中。\n【识别四类典型行为】\n研究选取超速、掉头、横越和锚泊四类行为。以掉头为例，短时间内连续变化的航向反映转弯过程，前后两段航迹的方向则有助于区分掉头和一般转向。团队将一维卷积网络与长短期记忆网络结合，用卷积提取局部变化，用时序模型识别完整的行为过程。\n【模型对比】\n在本组实验中，DCNN-LSTM 的准确率为 88.96%，精确率为 96.49%，召回率为 90.39%，F1 值为 0.9287。与单独使用卷积网络相比，组合模型的精确率更高，召回率较低。团队还对追越、偏离等非安全行为开展了识别研究。"],"cover":[null,"result-17-04.png"],"captionDetail":[null,"掉头时，航迹弯折并转向相反方向"],"gallery":[null,[{"image":"tracks.png","caption":"桥区水域 AIS 航迹聚类结果"},{"image":"result-17-03.png","caption":"超速行为样本中的航迹点分布"},{"image":"result-17-05.png","caption":"横越行为样本中的航向变化"},{"image":"result-17-06.png","caption":"锚泊期间船位在局部水域聚集"},{"image":"result-18-01.png","caption":"DCNN-LSTM 网络结构与特征提取过程"},{"image":"result-18-03.png","caption":"四种模型的准确率、精确率、召回率、F1 值和训练时间"}]],"related":[null,["f5febde3cd0b","7945c93c9c28","be950d33fcab","117374289a1e"]]},"97b5830c315d":{"title":["船舶轨迹预测","融合多元要素的船舶轨迹智能预测"],"body":["结合船舶运动状态、周边船舶的相对位置及水域环境，预测船舶后续航迹。通过比较预测位置与实际位置，分析直航、转向等场景中的预测误差。","桥区转向时，沿原航向外推很快就会偏离实际航迹。团队结合历史船位、运动状态和周边环境，预测未来一段时间内的船位变化。"],"detail":[null,"【让不同时间的观测能够相互比较】\n模型以经度、纬度、对地航速和对地航向组成的 AIS 序列为输入。针对采样间隔不均和轨迹缺失，先做插值与时序补全，再校验不同来源的观测，构建连续的运动序列。\n【选择影响预测的时间片段】\n团队研究了多头注意力与长短期记忆网络结合的预测方法，并用 SHAP 分析不同输入对预测结果的影响。在 GPA-LSTM 模型中，遗传算法与改进粒子群算法共同搜索隐藏层神经元数量、学习率等参数，依据适应度变化选择组合。\n【转向与高速直航】\n第一组航迹在上行途中明显向右转向，适合观察模型能否及时跟随航向变化。第二组航迹接近直线，但相邻船位距离较大，考验模型对航速和时间间隔的估计。图中红点为实测位置，蓝点为预测位置。\n【如何判断预测误差】\n平均位移误差（ADE）描述整段预测航迹与实测航迹的平均距离，终点位移误差（FDE）只看最后一个预测点。两组样本中，所提方法的平均位移误差分别约为 14.31 米和 16.88 米，终点位移误差分别约为 4.95 米和 33.98 米。"],"cover":[null,"result-20-04.jpg"],"captionDetail":[null,"多头注意力与 LSTM 相结合的轨迹预测网络"],"gallery":[null,[{"image":"result-21-00.jpg","caption":"GPA-LSTM 轨迹预测模型的参数寻优流程"},{"image":"result-22-04.png","caption":"场景一 · 桥区大幅度转向时的实测与预测轨迹"},{"image":"result-22-10.png","caption":"场景二 · 高速直航时的实测与预测轨迹"},{"image":"result-23-04.png","caption":"两条样本航迹的误差对比，最右两列以千米为单位"}]],"related":[null,["b2574ebbc916","782ead4d3e66","2f4c74584eea","5b7c5055545f","9bbc8c89909b"]]},"519f1d0673f2":{"title":["复杂环境视觉增强","复杂环境下的船舶视觉感知与图像增强"],"body":["针对雾天能见度低、船体边缘不清晰的问题，研究图像去雾与细节恢复方法，对比不同算法在真实水域中的成像效果。","雾气会降低船体与背景的对比度，雨丝和夜间照明又会掩盖轮廓。团队研究如何恢复船舶图像的可辨识细节，并将增强后的画面用于目标检测。"],"detail":[null,"【构造复杂天气样本】\n团队利用大气散射模型模拟雾天成像，叠加雨雪噪声模拟恶劣天气，并依据 Retinex 理论处理照度变化。通过对比模拟数据和真实水域画面，观察同一种方法能否适应不同光照、背景和能见度。\n【从不同尺度恢复船体边缘】\n在改进的 AOD-Net 中，混合空洞卷积提取不同范围的特征。高效通道注意力模块判断哪些特征更有用，像素注意力模块再为图像不同位置分配权重。两者结合，使网络能够分别处理天空、水面和船体受到的雾气影响。\n【同时检查颜色、亮度和结构】\n训练时联合使用结构相似性损失与 L1 损失，兼顾图像结构与像素差异。实验比较不同去雾方法对远处船体、岸线轮廓以及水面色彩的恢复效果。团队还研究了船舶图像去雨、去模糊和无人机低照度目标检测。"],"cover":[null,"dehaze.jpg"],"captionDetail":[null,"真实水域画面中不同图像增强方法的结果对照"],"gallery":[null,[{"image":"result-25-02.jpeg","caption":"改进 AOD-Net 的网络结构与注意力模块"},{"image":"result-25-04.jpeg","caption":"不同通道对船体轮廓和水面纹理的响应"},{"image":"result-26-01.jpg","caption":"模拟数据集上的图像恢复结果"},{"image":"result-24-04.jpeg","caption":"船舶图像增强处理流程"}]],"related":[null,["4ebdf14733e5","e1d8d64296fb","040c1de89621","5ce3cf0194da","cf84f5872ee6"]]},"dc687e44f565":{"title":["船舶目标检测","面向内河复杂场景的多任务船舶目标检测"],"body":["研究岸基、桥基和无人机视角下的船舶识别。针对小目标、船舶相互遮挡和低照度场景，比较不同检测模型定位船体的能力。","同一幅画面中，近处船舶可能遮挡后船，远处船舶只占很少的像素。团队在 YOLOv7 基础上设计 E-YOLO，研究复杂场景下检测精度与计算开销的关系。"],"detail":[null,"【让轻量网络保留空间信息】\nE-YOLO 用 FasterNetF 结构提取船体特征。逐点卷积组合通道信息，漏斗激活函数引入相邻像素的空间关系。检测网络还结合混洗注意力机制与边界框回归方法，改善密集目标的区分和定位。\n【逐类观察漏检和误检】\n团队分别比较多船同时出现、远距离小目标和船体相互遮挡时的检测框。雨雾和低照度实验进一步把视觉增强与目标检测串联起来，检查能见度下降时目标是否还能持续被识别。\n【实验结果】\n在包含矿砂船、集装箱船、散货船、杂货船、渔船和客船的对比实验中，E-YOLO 的 mAP@0.5 为 98.3%，平均处理速度为每秒 104 帧。相同表格中，YOLOv7 的两项结果为 93.8% 和每秒 84 帧。这些数值对应本组测试条件。"],"cover":[null,"detection.png"],"captionDetail":[null,"多船同时出现时各检测模型的识别结果"],"gallery":[null,[{"image":"result-27-00.jpeg","caption":"增强型 E-YOLO 检测网络结构"},{"image":"result-29-01.png","caption":"远距离小尺度船舶目标的检测对比"},{"image":"result-29-02.png","caption":"船体相互遮挡时的检测对比"},{"image":"result-30-02.png","caption":"低能见度环境下船舶目标的定位结果"},{"image":"result-28-04.png","caption":"六类船舶的检测结果与各模型处理速度"}]],"related":[null,["834879dd7e25","6414d5c7d0dc","70823a1a6684","9818a99e3080","c6a262ad818b"]]},"3d32061ec4ed":{"title":["异构数据协同感知","基于多特征融合的异构数据协同感知"],"body":["统一视频与 AIS 数据的时间和空间坐标，将相机中的船舶与航迹匹配。结合桥区通航边界，验证船舶偏航、船速异常及过桥间距不足等预警功能。","监控视频能看到船舶，AIS 报文能提供位置和运动状态。团队研究怎样把两种观测对应到同一艘船，并持续跟踪船舶与桥梁的相对位置。"],"detail":[null,"【把经纬度映射到视频画面】\n团队标定岸基或桥基相机，求解地理平面与像素平面之间的映射关系。对 AIS 数据进行清洗，筛选监管水域范围和航行状态，再把船位投影到监控画面中，使两种来源的观测可以在同一坐标系下比较。\n【为视频中的船舶匹配 AIS 记录】\nE-YOLO 逐帧检测船舶，DeepSORT 将连续画面中的检测框关联成视觉轨迹。系统将 AIS 投影点组织成 KD 树，为每个视觉目标的中心点查找最近投影点。只有距离满足阈值要求时，才将这组观测视为有效匹配。\n【四种航行场景的验证】\n实验覆盖 502 幅图像、1,545 个数据点。四种场景的关联准确率依次为 95.04%、94.44%、94.77% 和 80.00%，汇总准确率为 91.06%。对齐后的航迹可用于分析偏航、异常变速和过桥距离变化，辅助桥区防撞预警。"],"cover":[null,"result-31-00.jpeg"],"captionDetail":[null,"视频船舶目标与地图船位之间的坐标映射"],"gallery":[null,[{"image":"result-32-04.jpeg","caption":"地理监管区域与视频监管区域的对应关系"},{"image":"result-32-00.jpg","caption":"AIS 数据筛选与视觉轨迹提取流程"},{"image":"result-34-03.png","caption":"船舶驶向桥区时的现场视频画面"},{"image":"result-34-01.png","caption":"四种航行场景的图像数量、数据点数和关联准确率"}]],"related":[null,["eb58f89f5c85","74b6734cfb12","b2574ebbc916","aa518aba8d92"]]},"f3c1626e5652":{"body":["相关技术应用于长江桥梁工程施工水域的通航安全管理，以及武汉沌口长江大桥、二七长江大桥和天兴洲长江大桥的防撞设施设计与安装。","从桥梁选址、施工到运营，船舶通航和桥墩防护面临不同问题。团队的研究涉及航迹分析、船撞风险评估、主动预警和被动防撞设施。"],"detail":["施工水域内，过往船舶需要在通航孔、施工区和作业船舶之间保持安全间距。团队结合桥区船舶航迹和现场观测，分析船舶的通航路径及其与桥墩、施工边界的相对位置。\n桥梁防撞工作还涉及防撞设施的设计与安装。不同桥梁的通航条件各异，现场水域的船舶操纵特点是开展分析的重要依据。","【施工期间的通航管理】\n施工船、作业区和正常航行的船舶会同时出现在桥区。现场管理人员需要知道船舶正在驶向哪个通航孔、航迹是否接近施工边界。团队把实际航迹与视频画面对应起来，帮助分析过桥场景。\n【运营期间的桥墩防护】\n船舶接近桥梁时，可根据来船位置和运动趋势识别偏航风险。防撞设施则从桥墩所受撞击力出发，服务于结构防护。武汉沌口、二七和天兴洲长江大桥的应用涉及桥墩防撞力设计、防撞设施安装与维护。\n【工程应用与培训】\n技术应用还包括通航桥孔限高预警、桥区航行安全保障和引航员操纵训练。下方可查阅相关工程记录和培训案例。"],"section":[null,"应用概览"],"gallery":[null,[{"image":"result-34-03.png","caption":"船舶接近桥梁时的水面视角"},{"image":"result-32-04.jpeg","caption":"地理边界与视频监管区域的对应关系"}]],"related":[null,["971ab7bb21f5","practice-01","practice-02","practice-03","practice-04","practice-05","practice-06","practice-07","practice-09","practice-10","practice-11","practice-12","practice-13","practice-14","practice-15"]]},"971ab7bb21f5":{"body":["结合长江引航中心的培训场景，应用桥区通航安全与主动防撞预警技术，训练引航员的船舶过桥操纵与应急处置能力。","桥区通航安全与主动防撞预警技术用于船舶进江引航和引航员培训，累计培训 100 余人次。"],"captionDetail":["全任务船舶操纵模拟器","团队实验设备 · 全任务船舶操纵模拟器"],"detail":["过桥训练关注三个环节。进桥前，引航员结合航迹和通航孔位置选择进桥航向。接近桥梁时，持续观察船位变化，判断船舶是否偏离计划航线。出现偏航或过桥间距不足的预警时，结合现场条件判断操纵时机。\n模拟器可以重现船舶接近桥梁和驶离桥区的过程，便于对照操纵动作、船位变化和预警信息复盘。","培训围绕船舶驶近桥区、对准通航孔和通过桥梁时的操纵展开。进桥前关注来船相对于桥孔的位置与航向，接近桥梁时连续观察船位变化。\n结合主动防撞预控预警，培训关注偏航等风险出现后如何判断操纵时机，提升引航员的过桥操控技能与应急处置能力。"],"partner":[null,"长江引航中心"],"period":[null,"2010 年 1 月起"],"section":[null,"工程与培训"],"related":[null,["97b5830c315d","f3c1626e5652"]]},"b17cee076b36":{"detail":[null,"围绕内河桥区水域，研究怎样把船舶目标、运动轨迹和通航环境联系起来。重点关注同一船舶在 AIS 和视频中的对应关系，以及连续观测如何服务于过桥态势判断与一体化监管。"],"cover":[null,"result-31-00.jpeg"],"captionDetail":[null,"船位信息与视频影像的坐标对应"],"related":[null,["3d32061ec4ed"]]},"2bb596134ff2":{"detail":[null,"同一艘船在视频里表现为不断移动的目标，在 AIS 报文中表现为离散的时空坐标。项目围绕船舶过桥场景的多模态感知与建模，研究不同观测如何在同一时空框架下表达。"],"cover":[null,"result-32-04.jpeg"],"captionDetail":[null,"地理水域与视频场景的区域匹配"],"related":[null,["3d32061ec4ed"]]},"7622c5b52deb":{"detail":[null,"研究如何从位置、速度和航向等连续观测中识别船舶过桥场景，结合航道边界与交通环境理解转向、追越和偏离等行为的含义。"],"cover":[null,"result-17-05.png"],"captionDetail":[null,"桥区船舶横越行为航迹示例"],"related":[null,["b65292e75e68"]]},"9db5a869740b":{"detail":[null,"项目围绕船岸观测信息如何共同支持船桥主动避碰展开，关注船舶接近桥梁时的相对位置、运动趋势和防撞预警。"],"cover":[null,"result-06-01.png"],"captionDetail":[null,"船舶避碰与协同调度平台"],"related":[null,["3d32061ec4ed"]]},"d02288eeac6f":{"detail":[null,"长江干线水上突发事件涉及人员搜救和溢油应急处置两类任务。该项目面向长江大保护的管理需求，研究水上搜救及溢油应急能力提升问题。项目由郑元洲老师主持，研究期为 2019 年 3 月至 2021 年 3 月。"],"cover":[null,"result-34-04.png"],"captionDetail":[null,"相关环境 · 长江航行水域，非事故现场"]},"69473f1be273":{"detail":[null,"项目以长江干线武汉辖段连续桥区为对象，研究船舶驶离一座桥梁后，进入下一座桥梁前可用于调整航向与航位的水域空间。郑元洲老师参与该项研究。"],"cover":[null,"tracks.png"],"captionDetail":[null,"相关研究 · 桥区历史航迹分布"],"related":[null,["97b5830c315d"]]},"aa518aba8d92":{"detail":[null,"成果聚焦船舶驶近、进入和通过桥区时的连续观测。将船舶位置、运动趋势与桥孔及监管水域相联系，为过桥场景分析和水上施工安全管理提供依据。"],"cover":[null,"result-09-05.png"],"captionDetail":[null,"2025 年 · 中国商业联合会科学技术奖一等奖证书"],"related":[null,["3d32061ec4ed"]]},"c33a8c04a2ff":{"detail":[null,"成果面向水上交通监管，将船舶目标识别、航行状态分析与多源观测结合，为从监控画面中持续识别船舶和判断其运动趋势提供支撑。"],"cover":[null,"result-09-01.png"],"captionDetail":[null,"2024 年 · 中国发明协会发明创业奖创新奖一等奖证书"],"related":[null,["3d32061ec4ed"]]},"52d0c77b9e96":{"detail":[null,"桥区环境中，船舶运动受到航道、桥孔和相邻船舶影响。成果围绕桥区船舶运动状态辨识、轨迹分析及安全风险预警开展研究。"],"cover":[null,"result-09-03.png"],"captionDetail":[null,"2023 年 · 中国发明协会发明创业奖项目奖金奖证书"],"related":[null,["b65292e75e68"]]},"117374289a1e":{"detail":[null,"成果将船舶行为建模与视觉感知联系起来。通过分析航迹的时序特征和画面中的船舶目标，研究如何在复杂航行场景下识别船舶的运动行为。"],"cover":[null,"result-09-00.png"],"captionDetail":[null,"2023 年 · 中国航海学会科技进步奖二等奖证书"],"related":[null,["b65292e75e68"]]},"0aa2df02e093":{"detail":[null,"成果围绕复杂水域的船舶智慧航行平台，研究船舶运动信息、通航环境和航行任务之间的关系。相关实验平台可用于交通流模拟、船舶避碰演示与数据回放。"],"cover":[null,"result-09-04.jpeg"],"captionDetail":[null,"2022 年 · 中国航海学会科技进步奖二等奖证书"],"related":[null,["97b5830c315d"]]},"0fb6bc037469":{"detail":[null,"成果将航海操纵中的实际问题与机器学习方法结合，围绕船舶运动状态与控制开展技术研发，服务于智能运动控制在航海实践中的应用。"],"cover":[null,"result-09-02.png"],"captionDetail":[null,"2022 年 · 中国产学研合作促进会产学研合作创新成果奖一等奖证书"],"related":[null,["97b5830c315d"]]},"cf44fff6622a":{"detail":[null,"远处小目标与近处大船在图像中所占的像素差异显著。该成果聚焦不同尺度水上目标的视觉感知，研究如何从复杂水面背景中辨识目标。"],"cover":[null,"result-29-01.png"],"captionDetail":[null,"相关研究 · 小尺度船舶检测结果"],"related":[null,["dc687e44f565"]]},"9a0327c68fff":{"detail":[null,"研究涉及船舶自主航行中的运动状态分析、航行路径与避碰决策。团队通过船舶避碰与协同调度平台演示多船会遇和局部水域避碰过程。"],"cover":[null,"result-06-01.png"],"captionDetail":[null,"相关平台 · 船舶避碰与协同调度"],"related":[null,["97b5830c315d"]]},"0bf4404dce30":{"detail":[null,"无人艇规划航路时需要同时考虑航行任务、周边目标及相对运动。团队相关技术研究包括多艇作业区域划分、航行路径安排和自主避碰。"],"cover":[null,"result-19-00.png"],"captionDetail":[null,"相关研究 · 船舶相对运动关系"],"related":[null,["97b5830c315d"]]},"4a3f05d356af":{"related":[null,["3d32061ec4ed"]],"detail":[null,"从桥梁选址、施工到运营，船舶通航和桥墩防护面临不同问题。团队的研究涉及航迹分析、船撞风险评估、主动预警和被动防撞设施。"]},"cf3933fd1e53":{"related":[null,["b17cee076b36"]],"detail":[null,"围绕内河桥区水域，研究怎样把船舶目标、运动轨迹和通航环境联系起来。重点关注同一船舶在 AIS 和视频中的对应关系，以及连续观测如何服务于过桥态势判断与一体化监管。\n同一艘船在视频里表现为不断移动的目标，在 AIS 报文中表现为离散的时空坐标。项目围绕船舶过桥场景的多模态感知与建模，研究不同观测如何在同一时空框架下表达。"],"cover":[null,"result-31-00.jpeg"],"captionDetail":[null,"船位信息与视频影像的坐标对应"]},"0a85cf0bfcd3":{"related":[null,["74b6734cfb12"]],"detail":[null,"将 AIS 船位投影到相机画面后，视频中的目标与 AIS 记录可以在同一坐标系内比较。相关研究利用 KD 树执行最近邻查询，并根据距离阈值筛选有效匹配，为船舶防撞预警提供关联后的观测信息。"],"cover":[null,"result-31-00.jpeg"],"captionDetail":[null,"相关研究 · 基于多特征融合的异构数据协同感知"]},"e9854eb6c139":{"related":[null,["aa518aba8d92"]],"detail":[null,"成果聚焦船舶驶近、进入和通过桥区时的连续观测。将船舶位置、运动趋势与桥孔及监管水域相联系，为过桥场景分析和水上施工安全管理提供依据。"],"cover":[null,"result-09-05.png"],"captionDetail":[null,"2025 年 · 中国商业联合会科学技术奖一等奖证书"]},"e1d8d64296fb":{"detail":[null,"无人机在低照度环境下获取的水面画面往往对比度低，远处船体边缘不易辨认。该研究围绕无人机海事监控，将低照度视觉处理与船舶目标定位结合，研究端到端的检测方法。"],"cover":[null,"result-24-05.jpeg"],"captionDetail":[null,"相关研究示意 · 复杂环境下的船舶视觉感知与图像增强"],"related":[null,["519f1d0673f2"]]},"b2574ebbc916":{"detail":[null,"研究把船舶短期运动趋势预测与异常行为检测联系起来。通过分析时空航迹及其变化，为船舶驶近桥梁时的碰撞风险预警提供判断依据。"],"cover":[null,"result-20-04.jpg"],"captionDetail":[null,"相关研究示意 · 融合多元要素的船舶轨迹智能预测"],"related":[null,["97b5830c315d"]]},"d4c344b5e25f":{"detail":[null,"海洋漂浮垃圾清理需要从复杂水面背景中定位待清理目标。这项研究面向自主海洋垃圾清理，探索轻量化检测 Transformer 在海上环境中的应用。"],"cover":[null,"result-34-03.png"],"captionDetail":[null,"水面观测场景示例，非该论文的实验结果"],"related":[null,["dc687e44f565"]]},"7945c93c9c28":{"detail":[null,"研究以 AIS 航行记录为依据，分析桥区船舶的运动特征，从连续变化的航速、航向与位置中检测非安全行为。"],"cover":[null,"result-17-03.png"],"captionDetail":[null,"相关研究示意 · 船舶行为建模与异常行为检测"],"related":[null,["b65292e75e68"]]},"834879dd7e25":{"detail":[null,"针对内河监控中目标尺度差异大、船舶相互遮挡等问题，研究增强型船舶检测算法。团队通过网络结构改进和多种检测模型的对比实验，评估六类船舶目标的识别表现。"],"cover":[null,"result-27-00.jpeg"],"captionDetail":[null,"相关研究示意 · 面向内河复杂场景的多任务船舶目标检测"],"related":[null,["dc687e44f565"]]},"040c1de89621":{"detail":[null,"雨丝叠加在船体和远岸背景上，容易干扰边缘辨识。论文面向复杂自然环境中的单幅船舶图像，研究去除雨纹干扰并保留船舶细节的方法。"],"cover":[null,"result-24-04.jpeg"],"captionDetail":[null,"相关研究示意 · 复杂环境下的船舶视觉感知与图像增强"],"related":[null,["519f1d0673f2"]]},"5ce3cf0194da":{"detail":[null,"研究聚焦低照度条件下的内河船舶图像。通过上下文感知网络利用周围区域的信息，分析暗部船体轮廓和局部细节的恢复问题。"],"cover":[null,"result-24-05.jpeg"],"captionDetail":[null,"相关研究示意 · 复杂环境下的船舶视觉感知与图像增强"],"related":[null,["519f1d0673f2"]]},"4ebdf14733e5":{"detail":[null,"团队改进 AOD-Net，将混合空洞卷积与通道、像素注意力相结合，并通过结构相似性与像素误差的联合约束，兼顾自然场景中的雾气去除、色彩与亮度保持。"],"cover":[null,"dehaze.jpg"],"captionDetail":[null,"相关研究示意 · 复杂环境下的船舶视觉感知与图像增强"],"related":[null,["519f1d0673f2"]]},"f5febde3cd0b":{"detail":[null,"模型将卷积网络提取局部特征的能力与 LSTM 分析时间序列的能力结合，研究桥区超速、掉头、横越和锚泊行为的检测，比较不同分类模型的识别结果。"],"cover":[null,"result-18-01.png"],"captionDetail":[null,"相关研究示意 · 船舶行为建模与异常行为检测"],"related":[null,["b65292e75e68"]]},"eb58f89f5c85":{"detail":[null,"专著围绕内河船舶行为建模与视觉融合感知展开，涉及航行数据分析、视觉目标跟踪及不同来源船舶信息的关联。由西北工业大学出版社出版，ISBN 978-7-5612-9233-4。"],"cover":[null,"result-32-00.jpg"],"captionDetail":[null,"相关研究示意 · 基于多特征融合的异构数据协同感知"],"related":[null,["3d32061ec4ed"]]},"6414d5c7d0dc":{"detail":[null,"研究以 YOLOv5s 为基础，探索在限制模型计算开销的同时保留船舶识别能力的方法。相关研究场景包括内河小目标、密集船舶和相互遮挡。"],"cover":[null,"result-29-01.png"],"captionDetail":[null,"相关研究示意 · 面向内河复杂场景的多任务船舶目标检测"],"related":[null,["dc687e44f565"]]},"5b7c5055545f":{"detail":[null,"论文研究如何使用改进粒子群优化算法（IPSO）对极限学习机（ELM）进行优化，依据内河船舶历史运动数据预测后续轨迹。"],"cover":[null,"tracks.png"],"captionDetail":[null,"相关研究示意 · 融合多元要素的船舶轨迹智能预测"],"related":[null,["97b5830c315d"]]},"be950d33fcab":{"detail":[null,"研究面向桥区水域的追越与偏离行为。追越涉及多艘船舶相对位置的变化，偏离则要对照通常通航路径分析单船航迹。"],"cover":[null,"result-17-01.png"],"captionDetail":[null,"相关研究示意 · 船舶行为建模与异常行为检测"],"related":[null,["b65292e75e68"]]},"782ead4d3e66":{"detail":[null,"论文采用遗传算法与蚁群算法组成的混合优化方法研究 BP 神经网络航迹预测。研究关注模型参数选择如何影响对船舶后续位置的估计。"],"cover":[null,"tracks.png"],"captionDetail":[null,"相关研究示意 · 融合多元要素的船舶轨迹智能预测"],"related":[null,["97b5830c315d"]]},"70823a1a6684":{"detail":[null,"研究将双目立体视觉用于船舶识别和深度估计。在图像中识别船舶后，利用两个视角之间的对应关系估计距离，为描述船舶空间位置提供补充信息。"],"cover":[null,"detection.png"],"captionDetail":[null,"相关研究示意 · 面向内河复杂场景的多任务船舶目标检测"],"related":[null,["dc687e44f565"]]},"2f4c74584eea":{"detail":[null,"研究利用长短期记忆网络处理内河船舶的历史运动序列，并通过遗传算法优化网络参数，用于预测后续船位变化。"],"cover":[null,"tracks.png"],"captionDetail":[null,"相关研究示意 · 融合多元要素的船舶轨迹智能预测"],"related":[null,["97b5830c315d"]]},"9818a99e3080":{"detail":[null,"该美国专利以智慧海事中的内河船舶为对象，将船舶识别和深度估计结合起来，覆盖方法、系统、介质、设备及终端。识别结果说明画面中船舶的位置，深度估计补充相机与船舶间的空间距离信息。"],"cover":[null,"detection.png"],"captionDetail":[null,"相关研究 · 面向内河复杂场景的多任务船舶目标检测"],"related":[null,["dc687e44f565"]]},"c6a262ad818b":{"detail":[null,"该发明关注内河视频中船舶目标的识别与测距。识别过程定位船舶，距离信息则用于描述目标与观测位置的空间关系。"],"cover":[null,"result-29-02.png"],"captionDetail":[null,"相关研究 · 面向内河复杂场景的多任务船舶目标检测"],"related":[null,["dc687e44f565"]]},"cf84f5872ee6":{"detail":[null,"内河雾天画面中，船舶轮廓与岸线容易被雾气掩盖。该专利面向智能船舶的雾天场景恢复，配套研究采用混合空洞卷积和注意力机制提取细节，并对比真实水域和模拟雾天场景的恢复效果。"],"cover":[null,"result-25-02.jpeg"],"captionDetail":[null,"相关研究 · 复杂环境下的船舶视觉感知与图像增强"],"related":[null,["519f1d0673f2"]]},"95e55dfd1092":{"detail":[null,"该发明面向桥区水域的船桥主动避碰系统验证，通过构建可供验证的场景，考察船舶驶近桥梁时的风险辨识和主动避碰功能。"],"cover":[null,"simulator.jpeg"],"captionDetail":[null,"相关研究 · 基于多特征融合的异构数据协同感知"],"related":[null,["3d32061ec4ed"]]},"7d54e940f6d7":{"detail":[null,"船舶靠离码头或在受限水域操纵时，驾驶人员需要掌握船体两侧与周围物体的间距。这项实用新型针对船舶两翼的距离观测，为操纵人员判断两侧余量提供测距手段。"],"cover":[null,"simulator.jpeg"],"captionDetail":[null,"相关设备 · 模拟驾驶台与船舶操纵视野"]},"74b6734cfb12":{"detail":[null,"将 AIS 船位投影到相机画面后，视频中的目标与 AIS 记录可以在同一坐标系内比较。相关研究利用 KD 树执行最近邻查询，并根据距离阈值筛选有效匹配，为船舶防撞预警提供关联后的观测信息。"],"cover":[null,"result-31-00.jpeg"],"captionDetail":[null,"相关研究 · 基于多特征融合的异构数据协同感知"],"related":[null,["3d32061ec4ed"]]},"41970b9630dd":{"detail":[null,"多艘无人测量船艇共同执行测量作业时，既要考虑单艇如何走完测线，也要考虑各艇的任务如何衔接。该专利针对多艇覆盖路径规划，研究如何组织航线以覆盖指定作业水域。"],"cover":[null,"result-06-01.png"],"captionDetail":[null,"相关研究平台 · 多船运动与协同调度演示"]},"8ed4cabf0c19":{"detail":[null,"单艘无人测量船舶需要通过多段航线完成指定水域的测量。该专利面向单艇覆盖作业，关注测量区域、测线安排和相邻航段之间的衔接。"],"cover":[null,"tracks.png"],"captionDetail":[null,"背景示例 · 内河水域的航迹分布"]},"3fe73c3514a5":{"detail":[null,"多艘水面无人艇同时航行时，一艘艇的转向和变速也会改变其与其他艇的会遇关系。这项发明聚焦群体航行中的自主避碰，关注多艇之间的运动关系及避让动作。"],"cover":[null,"result-19-00.png"],"captionDetail":[null,"相关研究 · 船舶相对运动关系示意"]},"41c3010c0801":{"detail":[null,"航海浮标为水上航行提供位置参照。浮标在水中受到的浮力与排水体积有关，浮力平衡会影响浮标露出水面的高度。这项实用新型着眼于浮力调节的便利性。"],"cover":[null,"result-34-04.png"],"captionDetail":[null,"应用环境示例 · 内河通航水域。图中未展示浮标实物。"]},"3c253737f69d":{"detail":[null,"航线选择既要考虑起点与终点之间的空间路径，还要考虑船舶在航行过程中如何改变运动状态。该发明从最优控制理论出发研究航线路径规划，涵盖规划方法、装置及其在船舶上的应用。"],"cover":[null,"result-19-00.png"],"captionDetail":[null,"相关研究 · 航行目标之间的相对位置和运动方向"]}}
 const additions=[{"uid":"practice-01","title":"桥梁水域通航安全技术服务","body":"为航运、港航企业及主管部门提供桥梁水域通航安全与船撞风险管理方面的技术服务。","partner":"武汉理工大学","period":"2002 年 1 月起","section":"工程与培训","detail":"桥梁选址、通航组织与运营管理都需要了解船舶通过桥区的方式。相关工作以桥梁水域通航安全和防船撞理论为基础，将航迹、桥孔和通航条件结合起来分析。\n应用单位登记的服务规模为累计签订技术服务合同 3,000 余项，统计范围包括航运、港航企业及主管部门。","cover":"tracks.png","captionDetail":"技术示例 · 桥区通航航迹的聚类结果","related":["b65292e75e68","f3c1626e5652"]},{"uid":"practice-02","title":"万州长江公路大桥被动防撞与技术服务","body":"围绕重庆万州长江公路大桥，开展被动防船撞装置及桥区通航安全管理方面的应用。","partner":"重庆交通大学","period":"2002 年 1 月起","section":"工程与培训","detail":"防护装置针对船舶可能碰撞桥墩的情形，通航管理则关注船舶在桥梁水域内的运行秩序。两类工作分别覆盖工程防护和日常管理。\n应用记录还列出该单位与航运、港航企业签订的技术服务合同 1,000 余项。","cover":"result-34-03.png","captionDetail":"相关场景 · 船舶接近跨江桥梁","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-03","title":"武汉三座长江大桥的防撞装置设计与安装","body":"应用对象包括武汉沌口长江大桥、二七长江大桥和天兴洲长江大桥。","partner":"武汉中创桥梁防撞工程有限公司","period":"2009 年 2 月起","section":"工程与培训","detail":"工程工作围绕桥梁防撞装置的设计与安装展开。主动防撞关注船舶接近桥梁时能否提前发现风险，被动防撞则通过系统装置承担桥墩防护任务。\n三座桥梁分别还有桥墩防撞力设计、设施安装和维护方面的应用记录。","cover":"result-34-04.png","captionDetail":"相关场景 · 桥区船舶通航环境","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-04","title":"桥梁船撞风险评估与防护方案设计","body":"将内河桥梁船撞风险评估与被动防撞技术用于桥梁防船撞方案及设施设计。","partner":"上海船舶运输科学研究所","period":"2005 年 1 月起","section":"工程与培训","detail":"风险评估关注桥区船舶可能怎样接近桥墩，以及碰撞可能对桥梁产生的影响。评估结果服务于防护方案选择和设施设计。\n应用工作还覆盖防护装置的工程技术服务，使风险分析与具体桥梁防护需求相衔接。","cover":"result-19-00.png","captionDetail":"方法示意 · 船舶运动的相对位置与方位","related":["97b5830c315d","f3c1626e5652"]},{"uid":"practice-05","title":"长江干线跨江桥梁建设与防船撞管理","body":"相关技术应用于长江干线 30 余座大型跨江桥梁的工程建设和防船撞管理。","partner":"长江航务管理局","period":"2002 年 1 月起","section":"工程与培训","detail":"桥梁建设期间，施工组织要考虑既有船舶通航需求。桥梁投入使用后，管理重点转向船舶通过桥区时的航行状态与桥墩防护。\n应用范围包括通航安全理论、主动防撞预控预警、被动防撞装置和桥梁水域通航安全管理。","cover":"field.png","captionDetail":"相关场景 · 武汉长江二桥水域现场数据采集","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-06","title":"深圳沿江高速通航桥孔限高预警","body":"将桥梁主动防船撞预控预警和智能导助航技术应用于通航桥孔限高预警系统。","partner":"武汉欣海远航科技研发有限公司","period":"2016 年 1 月起","section":"工程与培训","detail":"船舶进桥前，除了确认平面位置和航向，还要判断船舶水面以上高度能否满足桥孔的通航净空要求。\n限高预警把净空约束纳入过桥风险提示，服务于来船进入桥孔前的通航判断。","cover":"result-34-03.png","captionDetail":"相关场景 · 进桥方向的桥孔与来船","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-07","title":"长江干线桥梁水域通航安全管理","body":"围绕长江干线船舶通过桥区的过程，开展船舶通航安全与桥梁防船撞管理。","partner":"长江海事局","period":"2002 年 2 月起","section":"工程与培训","detail":"船舶在桥区转向、追越或偏离通常航路时，需要结合桥孔位置和周边交通判断风险。航迹分析与现场视频提供了相互补充的观察角度。\n相关技术涵盖主动防撞预控预警、被动防撞装置和桥梁水域通航安全管理。","cover":"result-31-00.jpeg","captionDetail":"技术示例 · 船位与监控画面中的船舶对应","related":["b65292e75e68","f3c1626e5652"]},{"uid":"practice-09","title":"万州长江公路大桥防船撞安全管理","body":"以万州长江公路大桥为对象，将内河桥梁被动防船撞技术与系统装置用于桥梁安全管理。","partner":"重庆市万州区人民政府","period":"2011 年 3 月至 2017 年 12 月","section":"工程与培训","detail":"这一应用以桥梁运营管理为重点。被动防撞设施承担船舶意外接触桥梁时的工程防护任务，相关管理工作关注桥梁防护装置在运营期间的使用。","cover":"result-34-04.png","captionDetail":"相关场景 · 桥梁水域内的船舶交通","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-10","title":"长江桥梁施工水域过桥场景感知","body":"将内河船舶过桥场景感知与协同监管关键技术用于长江桥梁工程施工水域安全管理。","partner":"中铁第四勘察设计院集团有限公司","period":"2019 年 5 月至 2023 年 12 月","section":"工程与培训","detail":"施工水域同时存在作业船舶和过往交通。判断一艘船是否接近作业区，需要把船位变化与施工边界联系起来。\n船舶过桥场景感知为现场管理提供来船位置、运动状态与水域边界的对应关系，辅助分析施工期间的通航情况。","cover":"result-32-04.jpeg","captionDetail":"技术示例 · 地图上的监管区域及其在视频中的位置","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-11","title":"苏通长江公路大桥桥区航行安全保障","body":"围绕苏通长江公路大桥桥区船舶通航安全，应用主动防船撞预控和通航管理技术。","partner":"江苏苏通大桥有限责任公司","period":"2002 年 2 月至 2017 年 12 月","section":"工程与培训","detail":"桥区安全保障需要持续了解船舶驶近桥梁时的运动趋势。通航安全分析提供了判断依据，主动预控用于在船舶通过桥梁前识别需要关注的情况。\n该项应用同时涉及桥梁水域防船撞理论及船舶通航安全管理。","cover":"prediction.png","captionDetail":"研究示例 · 桥区船舶位置预测与实测航迹","related":["97b5830c315d","f3c1626e5652"]},{"uid":"practice-12","title":"武汉白沙洲长江大桥建设与运营防护","body":"应用覆盖桥梁选址建设、施工期通航安全评估和运营阶段的防撞装置维护。","partner":"武汉市城市建设投资开发集团有限公司","period":"2012 年 1 月起","section":"工程与培训","detail":"在选址和建设阶段，工作关注桥梁对既有船舶通航的影响。进入施工阶段后，重点是评估并维护施工期的通航安全。\n桥梁运营期间，应用延伸至被动防撞装置的设计、安装和维护，覆盖桥梁不同阶段的防护需求。","cover":"field.png","captionDetail":"相关场景 · 武汉长江二桥现场观测","related":["b65292e75e68","f3c1626e5652"]},{"uid":"practice-13","title":"武汉沌口长江大桥桥墩防护","body":"内河桥梁被动防船撞技术用于沌口长江大桥桥墩防撞力设计、防撞设施安装与维护。","partner":"武汉中交沌口长江大桥投资公司","period":"2017 年 8 月至 2020 年 12 月","section":"工程与培训","detail":"防撞力设计关注桥墩在船舶碰撞情形下面临的受力要求。工程应用从桥墩防护设计延伸到设施安装，并覆盖安装后的维护工作。","cover":"result-34-03.png","captionDetail":"相关场景 · 船舶驶近桥墩与通航孔","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-14","title":"武汉天兴洲长江大桥防撞设施设计与维护","body":"将内河桥梁被动防船撞技术与系统装置用于天兴洲长江大桥的桥墩防护。","partner":"武汉天兴洲道桥投资开发有限公司","period":"2009 年 1 月至 2021 年 6 月","section":"工程与培训","detail":"应用内容包括确定桥墩防撞力的设计要求，以及配套防撞设施的安装与维护。工程防护与桥区通航管理从不同环节降低船舶碰撞桥墩带来的风险。","cover":"result-34-04.png","captionDetail":"相关场景 · 桥区水面与过往船舶","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"practice-15","title":"武汉二七长江大桥桥墩防撞工程","body":"二七长江大桥的工程应用包括桥墩防撞力设计以及防撞设施的安装与维护。","partner":"中铁大桥局武汉二七长江大桥项目经理部","period":"2015 年 10 月至 2021 年 6 月","section":"工程与培训","detail":"项目应用内河桥梁被动防船撞技术与系统装置，围绕桥墩的工程防护要求开展设计。现场工作还包括设施安装和后续维护，保障防护设施在运营期间发挥作用。","cover":"field.png","captionDetail":"相关场景 · 武汉长江二桥水域的现场采集设备","related":["3d32061ec4ed","f3c1626e5652"]},{"uid":"pilot-1","section":"试用系统","title":"安全帽佩戴检测系统","body":"系统对画面中的人员逐一定位，区分佩戴安全帽和未佩戴安全帽两种状态。","detail":"【识别结果】\n在人员密集的画面中，检测框标出头部位置，类别和置信度显示在目标旁边。选择检测目标后，可查看其边界框坐标，并在下方列表核对不同人员的检测结果。\n【输入与保存】\n试用系统采用 YOLOv8，支持单张和批量图片、视频文件及摄像头输入。处理后的图片或视频可保存，供后续查看。","demo":"result-37-00.gif","captionDetail":"安全帽与未佩戴安全帽目标的检测演示。演示界面署名见原图。","related":["dc687e44f565"]},{"uid":"pilot-2","section":"试用系统","title":"火焰与烟雾检测系统","body":"系统区分火焰、烟雾和正常画面，用检测框标出疑似火焰或烟雾的位置。","detail":"【识别结果】\n画面中同时出现火焰和烟雾时，可以分别查看类别、置信度和目标位置。结果列表保留各个检测目标的信息，便于对照原画面逐项复核。\n【输入与保存】\n试用系统采用 YOLOv8，支持单张和批量图片、视频文件及摄像头输入。处理后的图片或视频可保存，供后续查看。","demo":"result-37-01.gif","captionDetail":"火焰与烟雾目标定位及分类演示。演示界面署名见原图。","related":["dc687e44f565"]},{"uid":"pilot-3","section":"试用系统","title":"吸烟行为检测系统","body":"系统在图片、录像或实时摄像头画面中定位疑似吸烟行为。","detail":"【识别结果】\n检测画面标示目标区域，界面同步给出目标总数、单次检测用时和置信度。使用者可以选择目标，查看位置坐标并对照画面复核识别结果。\n【输入与保存】\n试用系统采用 YOLOv8，支持单张和批量图片、视频文件及摄像头输入。处理后的图片或视频可保存，供后续查看。","demo":"result-37-02.gif","captionDetail":"吸烟行为检测界面及结果列表。演示界面署名见原图。","related":["dc687e44f565"]}]
 for(const group of [...Object.values(data.content),...Object.values(data.catalog)]){
  if(!Array.isArray(group))continue
  for(const item of group){
   if(!Object.hasOwn(changes,item.uid))continue
   for(const [k,[was,now]] of Object.entries(changes[item.uid])){
    if(item[k]==null||item[k]===''||JSON.stringify(item[k])===JSON.stringify(was))item[k]=now
   }
  }
 }
 const list=data.content.applications
 if(!data.content.showcaseEdition)for(const entry of additions)if(!list.some(o=>o.uid===entry.uid))list.push(entry)
 data.content.showcaseEdition=2
}


// Applied to GitHub Pages. A local snapshot remains available when the network is down.
const apiHost='https://whut-misst.ruddyreed128.chatgpt.site'
const knownSlugs=new Set(content.people.map(p=>p.slug))
function cloudPersonURL(slug){
 return knownSlugs.has(slug)?slug+'.html':'zheng-yuanzhou.html?person='+encodeURIComponent(slug)
}
async function loadMISST(){
 const $=s=>document.querySelector(s),params=new URLSearchParams(location.search)
 const member=document.body.dataset.person!==undefined
 const localSlug=member?content.people[Number(document.body.dataset.person)].slug:null
 let revision='seed'
 try{
  const response=await fetch(apiHost+'/public',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(5000)})
  if(!response.ok)throw Error()
  const current=await response.json()
  revision=current.revision
  if(current.data){
   applyShowcase(current.data)
   for(const [name,record] of Object.entries({content,catalog,metrics})){
    for(const key of Object.keys(record))delete record[key]
    Object.assign(record,current.data[name])
   }
  }
 }catch{document.documentElement.dataset.offline='true'}
 document.documentElement.dataset.revision=revision
 const {people,settings:s,scenes,applications}=content
 const leader=people[0]
 const paragraphs=(element,text)=>{
  for(const t of text.split('\n').filter(t=>t.trim())){
   const p=document.createElement('p')
   p.textContent=t;element.append(p)
  }
 }
 const brand=$('.titles > :first-child')
 brand.replaceChildren()
 if(s.title.startsWith(s.unit)){
  const unit=document.createElement('span');unit.textContent=s.unit
  brand.append(unit,s.title.slice(s.unit.length))
 }else brand.textContent=s.title
 $('.english').textContent=s.english
 $('.en').textContent=s.short
 $('footer .wrap').textContent=s.title
 if(!member){
  document.title=s.title
  const scene=scenes[0]
  $('#scene').src=siteImage(scene.image)
  $('#scene').alt=scene.caption
  $('figcaption span').textContent=scene.caption
  $('#count').textContent='1 / '+scenes.length
  for(const el of document.querySelectorAll('.about>p'))el.remove()
  const tmp=document.createDocumentFragment();paragraphs(tmp,s.about)
  $('.leader').before(tmp)
  for(const el of document.querySelectorAll('.leader .name-link,.address .name-link'))el.textContent=leader.name
  for(const el of document.querySelectorAll('.photo-link img')){el.src=siteImage(leader.photo);el.alt=leader.name}
  const heading=$('.leader h3')
  heading.nextSibling.textContent=s.leaderText
  $('.address p').textContent=s.title
  for(const el of document.querySelectorAll('.application'))el.remove()
  for(const a of applications){
   const section=document.createElement('article'),title=document.createElement('h3')
   title.textContent=a.title;section.className='application';section.append(title);paragraphs(section,a.body)
   $('#research').append(section)
  }
 }else{
  const id=people.findIndex(p=>p.slug===(params.get('person')||localSlug))
  if(id<0){location.replace('../index.html?tab=team');return}
  document.body.dataset.person=id
  const p=people[id],mail=id?p.email:s.email
  document.title=p.name+' | '+s.short+' · '+s.title
  $('.crumbs span').textContent=p.name
  $('.identity h1').textContent=p.name
  $('.identity img').src=siteImage(p.photo,'../')
  $('.identity img').alt=p.name
  $('.identity .role').textContent=(id?'':'团队负责人 · ')+p.role
  const dl=$('.identity dl');dl.replaceChildren()
  for(const [label,text] of [['所在单位',s.unit],['研究方向',p.focus],['电子邮箱',mail]]){
   if(!text)continue
   const dt=document.createElement('dt'),dd=document.createElement('dd'),value=document.createElement('span')
   dt.textContent=label;value.textContent=text;if(label==='电子邮箱')value.className='mail'
   dd.append(value);dl.append(dt,dd)
  }
  $('.bio').replaceChildren($('.bio h2'));paragraphs($('.bio'),p.bio)
  $('.people-list').replaceChildren()
  people.forEach((other,i)=>{
   const a=document.createElement('a')
   a.href=cloudPersonURL(other.slug);a.textContent=other.name
   if(i===id)a.setAttribute('aria-current','page')
   $('.people-list').append(a)
  })
  const next=people[(id+1)%people.length]
  $('.return a:last-child').href=cloudPersonURL(next.slug)
  $('.return a:last-child').textContent='下一位　'+next.name+' →'
 }
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})

await loadMISST();
function escapeText(text){
  return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
}
function external(url,label){
  return '<a href="'+escapeText(url)+'" target="_blank" rel="noopener noreferrer">'+label+' ↗</a>'
}
const englishNames=content.people.map(p=>p.english)
function authorNames(p){
  const current=document.body.dataset.person
  const prefix=current===undefined?'':'../'
  return p.authors.split(/([,、;；])/).map(part=>{
    const name=part.trim().replace(/等$/,'').replaceAll('-',' ')
    const id=p.people.find(i=>members[i][0]===name||englishNames[i]===name)
    if(id===undefined)return escapeText(part)
    const label=escapeText(part.trim().replace(/等$/,''))
    const entry=String(id)===current?'<b>'+label+'</b>':
      '<a class="name-link" href="'+prefix+memberURL(id)+'" title="'+members[id][0]+'的个人主页">'+label+'</a>'
    return (part.startsWith(' ')?' ':'')+entry+(part.endsWith('等')?'等':'')
  }).join('')
}
function statistics(p,metric,provider){
  const ref=p.reference
  const count=x=>Number.isInteger(x)?x.toLocaleString('zh-CN'):'—'
  const cite=metric.cited??ref?.count
  const origin=metric.source||provider
  const dataSource=metric.cited!=null?origin:ref?'OpenAlex':''
  const date=metric.cited!=null?metric.date:ref?.date
  const downloadSource=metric.downloads!=null?metric.downloadSource||origin:''
  const note=[downloadSource,dataSource].filter((s,i,a)=>s&&a.indexOf(s)===i).join(' / ')
  const label=(name,n,source,date,more)=>'<div title="'+escapeText(source?source+' '+(date||''):'暂无可核实的数据')+'"><span>'+name+'</span><b>'+count(n)+(more?'+':'')+'</b></div>'
  const sourceText=escapeText(note+(note&&date?' · '+date:''))
  const source=ref&&metric.cited==null?'<a href="'+escapeText(ref.link)+'" target="_blank" rel="noopener noreferrer">'+sourceText+'</a>':sourceText
  return '<div class="stat" lang="zh-CN">'+label('下载量',metric.downloads,downloadSource,metric.date,metric.more)+label('被引量',cite,dataSource,date)+'<small>'+source+'</small></div>'
}
function publicationView(p){
  const china=p.lang==='zh'
  const isArticle=p.kind==='论文'||p.kind==='预印本'
  const provider=china?'知网':'Google Scholar'
  const lookup=china?'https://kns.cnki.net/kns8s/defaultresult/index?kw='+encodeURIComponent(p.title):
    'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.title+'"')
  const metric=metrics[p.key]
  const isCnkI=p.url.includes('cnki.net')
  const link=p.url?external(p.publisher||p.url,isCnkI?'知网条目':p.kind==='数据集'?'数据出版页':p.kind==='预印本'?'预印本':'出版方原文'):''
  const numbers=isArticle?statistics(p,metric||{},provider):''
  return `<article class="publication" lang="${p.lang}"><div class="citation">
    <div class="source">${p.year}　${escapeText(p.journal)}${p.kind!=='论文'?'　·　'+p.kind:''}</div>
    <h3>${resultLink(p)}</h3><p>${authorNames(p)}</p>
    <div class="outlets">${link}${p.publisher&&p.url.startsWith('https://doi.org/')?external(p.url,'DOI'):''}${isArticle&&!isCnkI?external(lookup,provider+' 检索'):''}</div>
    </div>${numbers}
    </article>`
}
function patentView(p){
  const us=p.no.startsWith('US')
  const no=p.no.replace(/^ZL/,'')
  const entry=p.official?external(p.official,'官方详情'):us?external('https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/'+p.no.replace(/B2$/,'').replace(/[^0-9]/g,''),'美国专利商标局原文'):
    external('https://epub.cnipa.gov.cn/','国家知识产权局检索入口')
  return `<article class="patent">
    <div class="source">${p.no}　·　${p.status}${p.number&&!us?'　·　'+p.number:''}</div>
    <h3>${resultLink(p)}</h3>
    ${p.authors?'<p>发明人　'+authorNames(p)+'</p><p>专利权人　'+p.unit+'</p>':''}
    <div class="outlets">${p.number?external('https://patents.google.com/patent/'+p.number+'/'+(us?'en':'zh'),'Google Patents '+(p.number.endsWith('A')?'申请公开页':'专利详情')):''}
    ${!us?'<button class="copy-id" data-id="'+no+'">复制申请号</button>':''}${entry}</div>
    </article>`
}
document.addEventListener('click',async e=>{
  if(!e.target.matches('.copy-id'))return
  const btn=e.target
  try{
    await navigator.clipboard.writeText(btn.dataset.id)
    btn.textContent='申请号已复制'
  }catch{btn.textContent=btn.dataset.id}
  setTimeout(()=>btn.textContent='复制申请号',2400)
})
function setupLibrary(){
  const list=catalog.publications
  const types=['全部','中文论文','英文论文','专著','预印本','数据集']
  render('.papers',list,publicationView)
  render('.filters',types,(label,i)=>'<button aria-pressed="'+(!i)+'">'+label+'</button>')
  $('#who').innerHTML='<option value="">全部成员</option>'+members.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')
  function filter(){
    const q=$('#paper-search').value.toLowerCase().trim()
    const id=$('#who').value
    const type=$('.filters [aria-pressed=true]').textContent
    let count=0
    list.forEach((p,i)=>{
      const label=p.kind==='论文'?(p.lang==='zh'?'中文':'英文')+'论文':p.kind
      const show=(id===''||p.people.includes(Number(id))) && (type==='全部'||type===label) &&
        [p.title,p.authors,p.journal,p.url,p.year,...p.people.map(n=>members[n][0])].join(' ').toLowerCase().includes(q)
      $('.papers').children[i].hidden=!show
      if(show)count++
    })
    $('#total').textContent='已收录 '+count+' 条'
    $('#empty').hidden=count!==0
  }
  $('.papers').insertAdjacentHTML('afterend','<p id="empty" hidden>当前条件下暂无已核实的条目。</p>')
  $('.filters').onclick=e=>{
    if(!e.target.matches('button'))return
    for(const b of $('.filters').children)b.setAttribute('aria-pressed',b===e.target)
    filter()
  }
  $('#who').onchange=filter
  $('#paper-search').oninput=filter
  filter()
}

function siteImage(file,prefix=''){
 return file.startsWith('web-')?'https://whut-misst.ruddyreed128.chatgpt.site/images/'+file:prefix+'assets/'+file
}
function detailURL(uid){
 return (document.body.dataset.person===undefined?'':'../')+'result.html?id='+encodeURIComponent(uid)
}
function resultLink(item){
 return '<a class="result-title" href="'+detailURL(item.uid)+'">'+escapeText(item.title)+'</a>'
}

const $=sel=>document.querySelector(sel)
const members=content.people.map(p=>[p.name,p.photo,p.role,p.focus,p.summary])
const {awards}=content
// 在研项目仅在郑元洲老师名下展示，保留原始主持或参与身份。
const zheng=content.people.findIndex(p=>p.slug==='zheng-yuanzhou')
const projects=content.projects
  .filter(p=>!p.ongoing||p.leader===zheng||p.participants.includes(zheng))
  .map(p=>p.ongoing?{...p,leader:p.leader===zheng?zheng:'',participants:p.participants.filter(id=>id===zheng)}:p)
function projectInfo(p){
  const ids=[...(p.leader===''?[]:[p.leader]), ...p.participants]
  return ids.map(id=>(id===p.leader?'主持':'参与')+' · <a class="name-link" href="'+memberURL(id)+'">'+members[id][0]+'</a>').join('　')
}
function record([date,title,subtitle]){
  return `<article class="record"><time>${date}</time><div><h3>${title}</h3><p>${subtitle}</p></div></article>`
}
for(const mail of document.querySelectorAll('.mail')){
  mail.innerHTML='<span>'+escapeText(mail.textContent.trim()||content.settings.email)+'</span><button aria-live="polite">复制邮箱</button>'
}
document.addEventListener('click',async e=>{
  if(!e.target.matches('.mail button'))return
  const button=e.target
  const address=button.previousElementSibling
  try{
    await navigator.clipboard.writeText(address.textContent)
    button.textContent='已复制'
  }catch{
    const range=document.createRange()
    range.selectNodeContents(address)
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    button.textContent='请手动复制'
  }
  setTimeout(()=>button.textContent='复制邮箱',2000)
})

function memberURL(index){
  const slug=content.people[index].slug
  return 'members/'+(typeof cloudPersonURL==='function'?cloudPersonURL(slug):slug+'.html')
}

const {news,scenes,topics}=content
function render(selector,items,template){
  $(selector).innerHTML=items.map(template).join('')
}
render('.members',members,([name,file,role,focus,bio],i)=>`
  <a class="member" href="${memberURL(i)}" aria-label="${name}的个人主页">
  <img src="${siteImage(file)}" alt="${name}">
  <div><h3>${name} <em>${role}</em></h3><strong>${focus}</strong><p>${bio}</p>
  <span class="visit">个人主页　→</span></div></a>`)
render('.portraits',members,([name,file],i)=>`
  <a href="${memberURL(i)}"><img src="${siteImage(file)}" alt="">${name}</a>`)
render('#news',news,({date,title,uid,body:text,image:pic})=>`
  <details><summary><time>${date}</time><span>${title}</span></summary>
  <p>${text}</p><a class="result-more" href="${detailURL(uid)}">查看详情</a>${pic?'<img src="'+siteImage(pic)+'" alt="项目路演">':''}</details>`)
render('#ongoing',projects.filter(p=>p.ongoing),p=>
  `<article><div>${p.type}　·　${p.date}</div><h3>${resultLink(p)}</h3><span>${p.code?'项目编号 '+p.code+'　　':''}${projectInfo(p)}</span></article>`)
render('.records',projects,p=>record([p.date,resultLink(p),p.type+(p.code?'　·　'+p.code:'')+'　　'+projectInfo(p)]))
render('.patents',catalog.patentRecords,patentView)
render('.awards',awards,p=>record([p.year,resultLink(p),p.prize]))
render('.topics',topics,({title,uid,body:text,image:file,caption})=>`<article class="topic">
  <div><h3>${resultLink({title,uid})}</h3><p>${text}</p><a class="result-more" href="${detailURL(uid)}">查看研究成果</a></div>
  <details><summary>${caption}</summary><img loading="lazy" src="${siteImage(file)}" alt="${caption}"></details></article>`)
let scene=0
function cycle(step){
  scene=(scene+step+scenes.length)%scenes.length
  const {image:file,caption}=scenes[scene]
  $('#scene').src=siteImage(file)
  $('#scene').alt=caption
  $('figcaption span').textContent=caption
  $('#count').textContent=(scene+1)+' / '+scenes.length
}
const slideBox=$('.opening figure'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let hovered=false,slideTimer
function schedule(){
  clearTimeout(slideTimer)
  if(document.body.classList.contains('standalone'))return
  const stopped=motion.matches||hovered||slideBox.querySelector(':focus-visible')||
     document.hidden||$('#home').hidden||scenes.length<2
  $('figcaption span').setAttribute('aria-live',stopped?'polite':'off')
  if(!stopped)slideTimer=setTimeout(()=>{cycle(1);schedule()},3000)
}
$('#next').onclick=()=>{cycle(1);schedule()}
$('#prev').onclick=()=>{cycle(-1);schedule()}
slideBox.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;schedule()}})
slideBox.addEventListener('pointerleave',()=>{hovered=false;schedule()})
for(const name of ['focusin','focusout'])slideBox.addEventListener(name,()=>queueMicrotask(schedule))
document.addEventListener('visibilitychange',schedule)
motion.addEventListener('change',schedule)
schedule()
function displayTab(id){
  const tab=document.querySelector('nav [data-tab="'+id+'"]')
  if(!tab)return
  for(const button of $('nav').children)button.setAttribute('aria-pressed',button===tab)
  for(const section of $('main').children)section.hidden=section.id!==id
  schedule()
  if(id==='search')$('#search input').focus({preventScroll:true})
}
$('nav').onclick=event=>{
  const tab=event.target.closest('button')
  if(!tab)return
  const id=tab.dataset.tab
  displayTab(id)
  history.replaceState({tab:id},'',location.protocol==='file:'?location.href:'?tab='+id)
}
const startTab=history.state?.tab || new URLSearchParams(location.search).get('tab')
if([...$('nav').children].some(b=>b.dataset.tab===startTab))displayTab(startTab)
$('.latest').hidden=!news.length&&!projects.some(p=>p.ongoing)
$('#ongoing').parentElement.hidden=!projects.some(p=>p.ongoing)
$('#news').parentElement.hidden=!news.length
$('.controls').hidden=scenes.length<2
setupLibrary()
const entries=[...document.querySelectorAll('.members>.member,.records>.record,.awards>.record,.topic,.application,.papers>.publication,.patents>.patent,#news details,.address')]
$('#search input').oninput=event=>{
  const query=event.target.value.trim().toLowerCase()
  const list=$('.matches')
  list.replaceChildren()
  if(!query)return
  for(const item of entries){
    if(!item.textContent.toLowerCase().includes(query))continue
    const copy=item.cloneNode(true)
    copy.hidden=false
    if(copy.matches('details'))copy.open=true
    list.append(copy)
  }
  if(!list.childElementCount)list.textContent='未找到相关资料，请尝试其他关键词。'
}


function card(item,compact=false){
 const file=item.cover||item.demo||item.image
 return '<a class="showcase-link" href="'+detailURL(item.uid)+'">'+
  (file?'<div class="illustration"><img loading="lazy" src="'+siteImage(file)+'" alt="'+escapeText(item.captionDetail||item.caption||item.title)+'"></div>':'')+
  '<div class="blurb">'+(item.partner?'<span>'+escapeText(item.partner)+'</span>':'')+
  '<h3>'+escapeText(item.title)+'</h3>'+(compact?'':'<p>'+escapeText(item.body||'')+'</p><span class="read-entry">查看详情</span>')+'</div></a>'
}
let selectGroup
function renderWork(){
 const apps=content.applications
 
 render('.spotlights',topics.slice(0,5),o=>card(o,true))
 const sets=[['研究成果',topics],['应用案例',apps.filter(o=>!o.demo&&o.section!=='试用系统')],['试用系统',apps.filter(o=>o.demo||o.section==='试用系统')]]
 const select=(index,update)=>{
  const choice=sets[index]||sets[0]
  for(const [i,b] of Array.from($('.result-tabs').children).entries())b.setAttribute('aria-pressed',String(index===i))
  render('.result-cards',choice[1],o=>card(o))
  if(update)history.replaceState({tab:'showcase',group:index},'',location.protocol==='file:'?location.href:'?tab=showcase&group='+index)
 }
 for(const [i,[label,items]] of sets.entries()){
  const b=document.createElement('button')
  b.textContent=label+'（'+items.length+'）'
  b.onclick=()=>select(i,true);$('.result-tabs').append(b)
 }
 const group=Number(history.state?.group??new URLSearchParams(location.search).get('group'))
 selectGroup=select
 select([0,1,2].includes(group)?group:0,false)
 document.querySelectorAll('.application').forEach((section,i)=>{
  const item=apps[i]
  section.innerHTML=card(item,true)
 })
}
renderWork()
function renderDetail(box,p,groups){
 const figures=[{image:p.cover||p.demo||p.image,caption:p.captionDetail||p.caption},...(p.gallery||[])].filter(pic=>pic.image)
 const open=(i)=>{
  const dialog=document.createElement('dialog')
  dialog.className='zoom-view'
  dialog.innerHTML='<div class="zoom-tools"><button aria-label="上一张">‹</button><span></span><button aria-label="下一张">›</button><button class="close" aria-label="关闭">关闭</button></div><div class="zoom-stage"><img alt=""></div><p></p>'
  const frame=dialog.querySelector('img'),actions=dialog.querySelectorAll('button')
  const show=(index)=>{
   i=(index+figures.length)%figures.length
   const pic=figures[i]
   frame.className=pic.image==='result-09-00.png'?'turn':''
   frame.src=siteImage(pic.image);frame.alt=pic.caption||p.title
   dialog.querySelector('p').textContent=frame.alt
   dialog.querySelector('span').textContent=(i+1)+' / '+figures.length
  }
  frame.onclick=()=>frame.classList.toggle('full-size')
  actions[0].onclick=()=>show(i-1)
  actions[1].onclick=()=>show(i+1)
  if(figures.length===1)actions[0].hidden=actions[1].hidden=true
  actions[2].onclick=()=>dialog.close()
  dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)}
  dialog.onclick=e=>{if(e.target===dialog||e.target.className==='zoom-stage')dialog.close()}
  dialog.onclose=()=>{dialog.remove();document.body.classList.remove('viewing')}
  show(i);document.body.append(dialog);document.body.classList.add('viewing');dialog.showModal()
 }
 const illustration=i=>{
  const pic=figures[i],b=document.createElement('button'),img=document.createElement('img'),cap=document.createElement('span')
  b.className='study-image';b.onclick=()=>open(i)
  b.setAttribute('aria-label','放大查看 · '+(pic.caption||p.title))
  img.src=siteImage(pic.image);img.alt=pic.caption||p.title
  if(i)img.loading='lazy'
  if(pic.image==='result-09-00.png')img.className='turn'
  cap.textContent=pic.caption||p.title
  b.append(img,cap);return b
 }
 const text=(tag,line)=>{const node=document.createElement(tag);node.textContent=line;box.append(node)}
 for(const line of (p.body||'').split('\n').filter(Boolean))text('p',line)
 if(figures.length)box.append(illustration(0))
 for(const line of (p.detail||'').split('\n').filter(Boolean)){
  if(/^【.+】$/.test(line))text('h3',line.slice(1,-1))
  else text('p',line)
 }
 if(figures.length>1){
  text('h3','研究图示')
  const gallery=document.createElement('div')
  gallery.className='study-gallery'
  for(let i=1;i<figures.length;i++)gallery.append(illustration(i))
  box.append(gallery)
 }
 const linked=(p.related||[]).map(uid=>groups.flatMap(([rows,label])=>rows.filter(o=>o.uid===uid).map(o=>[o,label]))[0]).filter(Boolean)
 if(linked.length){
  text('h3','相关成果')
  const refs=document.createElement('div');refs.className='references'
  for(const [item,label] of linked){
   const link=document.createElement('a'),kind=document.createElement('span')
   link.href=detailURL(item.uid);kind.textContent=label
   link.append(kind,item.title);refs.append(link)
  }
  box.append(refs)
 }
}
// Each entry keeps a shareable URL. Reuse the loaded records for navigation within the site.
const fullList=$('main'),listNav=$('nav').onclick
function visitPage(){
 const route=new URL(location.href)
 document.querySelector('.zoom-view')?.close()
 if(route.pathname.endsWith('/result.html')){
  const detail=document.createElement('main')
  detail.className='wrap'
  document.body.classList.add('standalone')
  $('main').replaceWith(detail)
  showDetail()
 }else{
  if($('main')!==fullList)$('main').replaceWith(fullList)
  document.title=content.settings.title
  document.body.classList.remove('standalone')
  $('nav').onclick=listNav
  const tab=route.searchParams.get('tab')||'home'
  if(tab==='showcase'){
   const i=Number(route.searchParams.get('group'))
   selectGroup([1,2].includes(i)?i:0,false)
  }
  displayTab(tab)
  hovered=false;schedule()
 }
}
function navigate(target){
 if(location.protocol==='file:'){location.href=target;return}
 history.pushState({},'',target)
 visitPage()
 window.scrollTo(0,0)
}
if(location.protocol!=='file:'){
 document.addEventListener('click',event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
  const link=event.target.closest('a[href]')
  if(!link||link.target||link.hasAttribute('download'))return
  const path=link.getAttribute('href')
  if(!/^(result\.html\?id=|index\.html\?tab=|\?tab=showcase)/.test(path))return
  event.preventDefault();navigate(path)
 })
 window.addEventListener('popstate',visitPage)
}
if(document.body.classList.contains('standalone'))visitPage()
function showDetail(){
 const id=new URLSearchParams(location.search).get('id')
 const groups=[
  [content.applications,'应用案例','showcase'],[topics,'研究成果','showcase'],
  [projects,'科研项目','projects'],[awards,'科研获奖','honors'],
  [catalog.publications,'论文著作','pubs'],[catalog.patentRecords,'团队专利','honors'],
  [catalog.personalPatents,'个人专利与申请','honors'],[catalog.software,'软件著作权','honors'],
  [news,'团队动态','home']]
 const [rows,label,tab]=groups.find(([rows])=>rows.some(p=>p.uid===id))||[[],'成果详情','home']
 const item=rows.find(p=>p.uid===id),main=$('main')
 clearTimeout(slideTimer)
 for(const btn of $('nav').children)btn.setAttribute('aria-pressed',btn.dataset.tab===tab)
 $('nav').onclick=e=>{
  const b=e.target.closest('button')
  if(b)navigate('index.html?tab='+b.dataset.tab)
 }
 const back='index.html?tab='+tab+(rows===content.applications?'&group='+(item?.section==='试用系统'?2:1):'')
 main.innerHTML='<div class="result-trail"><a href="index.html">首页</a> / <a href="'+back+'">'+label+'</a> / 详情</div>'
 if(!item){main.insertAdjacentHTML('beforeend','<p>该条目已更新或移除。请返回栏目查看最新成果。</p>');return}
 const p=item,title=escapeText(p.title),siblings=rows===content.applications?rows.filter(o=>(o.section==='试用系统')===(p.section==='试用系统')):rows,index=siblings.indexOf(item)
 document.title=p.title+' | '+content.settings.short
 const box=document.createElement('article')
 box.className='result-body'
 const part=(key,value)=>value?'<dt>'+key+'</dt><dd>'+value+'</dd>':''
 const list=(p.people||[]).map(i=>'<a class="name-link" href="'+memberURL(i)+'">'+members[i][0]+'</a>').join('、')
 let meta='',extra=''
 if(rows===catalog.publications){
  meta=part('作者',authorNames(p))+part('出版年份',p.year)+part('期刊或出版社',escapeText(p.journal))+part('类型',p.kind)+part('DOI',p.url.startsWith('https://doi.org/')?escapeText(p.url.slice(16)):'')
  extra=publicationView(p)
 }else if(rows===catalog.patentRecords||rows===catalog.personalPatents){
  meta=part('专利号',escapeText(p.no))+part('公告号',p.number)+part('发明人',p.authors?authorNames(p):'')+part('专利权人',p.unit)+part('状态',p.status)
  extra=patentView(p)
 }else if(rows===projects){
  meta=part('项目类别',p.type)+part('研究期限',p.date)+part('项目编号',p.code)+part('团队成员',projectInfo(p))
 }else if(rows===awards)meta=part('获奖年份',p.year)+part('奖项',p.prize)+part('获奖成员',list)
 else if(rows===catalog.software)meta=part('登记号',p.no)+part('关联成员',list)
 else if(rows===content.applications)meta=part('应用单位',p.partner)+part('应用时间',p.period)+part('系统状态',p.section==='试用系统'?'试用':'')
 else if(p.date)meta=part('时间',p.date)
 box.innerHTML='<div class="result-type">'+(p.section==='试用系统'?'试用系统':label)+'</div><h1>'+title+'</h1>'+(meta?'<dl>'+meta+'</dl>':'')
 if(extra){
  const temp=document.createElement('div');temp.innerHTML=extra
  for(const el of temp.querySelectorAll('.outlets,.stat'))box.append(el)
 }
 renderDetail(box,p,groups)
 const next=siblings[(index+1)%siblings.length]
 box.insertAdjacentHTML('beforeend','<div class="result-foot"><a href="'+back+'">返回'+label+'</a>'+(next!==p?'<div>下一项　'+resultLink(next)+'</div>':'')+'</div>')
 main.append(box)
}

document.documentElement.dataset.ready="true";
})()