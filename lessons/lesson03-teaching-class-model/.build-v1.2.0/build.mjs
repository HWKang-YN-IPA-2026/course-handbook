import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const lessonDir = "/Users/khw/Documents/Codex/Class/Improvement of Programming Ability/课程方案/第03次课";
const skillDir = "/Users/khw/.codex/plugins/cache/openai-primary-runtime/presentations/26.909.12148/skills/presentations";
const buildDir = path.join(lessonDir, ".build-v1.2.0");
const outputDir = path.join(lessonDir, ".validated-v1.2.0");
const finalPath = path.join(outputDir, "第03次课课件-v1.2.0-validated.pptx");
const python = "/Users/khw/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3";
const font = "Arial Unicode MS";
const mono = "Menlo";
const C = {
  purple: "#59449B", plum: "#5B1875", dark: "#172B3A", text: "#24394A",
  pale: "#EEF3F7", pale2: "#F7F5FC", line: "#6B58C7", muted: "#71808E",
  green: "#27856A", red: "#B84B56", amber: "#B17818", blue: "#287EA2", white: "#FFFFFF",
  yellow: "#FBF7EE", pink: "#FFF3F4"
};

const deck = Presentation.create({ slideSize: { width: 1280, height: 720 } });
let page = 0;

function rect(s,x,y,w,h,fill=C.white,line=C.line,r=false,width=1.2){return s.shapes.add({geometry:r?"roundRect":"rect",position:{left:x,top:y,width:w,height:h},fill,line:{fill:line,width}});}
function line(s,x,y,w,h,color=C.line,dash="solid",width=1.7){if(w<0){x+=w;w=-w;}if(h<0){y+=h;h=-h;}return s.shapes.add({geometry:"line",position:{left:x,top:y,width:Math.max(1,w),height:Math.max(1,h)},fill:"none",line:{fill:color,width,dash}});}
function ellipse(s,x,y,w,h,fill=C.white,lineColor=C.line){return s.shapes.add({geometry:"ellipse",position:{left:x,top:y,width:w,height:h},fill,line:{fill:lineColor,width:1.5}});}
function diamond(s,x,y,w,h,fill=C.white,lineColor=C.line){return s.shapes.add({geometry:"diamond",position:{left:x,top:y,width:w,height:h},fill,line:{fill:lineColor,width:1.5}});}
function txt(s,t,x,y,w,h,size=20,color=C.text,bold=false,align="left",face=font){const q=s.shapes.add({geometry:"textbox",position:{left:x,top:y,width:w,height:h},fill:"none",line:{fill:"none",width:0}});q.text=t;q.text.style={typeface:face,fontSize:size,color,bold,alignment:align,verticalAlignment:"middle",autoFit:"none"};return q;}
function base(title,section,notes=""){const s=deck.slides.add();page++;s.background.fill=C.white;rect(s,0,0,18,720,C.purple,C.purple);txt(s,title,65,28,990,58,31,C.dark,true);rect(s,56,92,1168,2,C.line,C.line);rect(s,1090,27,134,34,C.pale2,"#8B72DE",true);txt(s,section,1098,29,118,28,13,C.purple,true,"center");rect(s,56,683,1168,1,"#DED9F4","#DED9F4");txt(s,"编程能力提升 · 实践一 · 第03次课",78,687,430,18,10,C.muted);txt(s,"选课系统 v0.2",548,687,184,18,10,C.purple,false,"center");txt(s,`${String(page).padStart(2,"0")} / 42`,1120,687,96,18,10,C.purple,true,"right");if(notes)s.speakerNotes.textFrame.setText(notes);return s;}
function cover(){const s=deck.slides.add();page++;s.background.fill="#F8F7FC";rect(s,0,0,1280,18,C.purple,C.purple);txt(s,"编程能力提升 · 实践一",82,70,600,35,20,C.purple,true);txt(s,"需求模型到数据库结构",82,135,1000,72,46,C.dark,true);txt(s,"课程、教学班与学期的数据建模",82,215,1000,55,30,C.plum,true);rect(s,82,315,1116,3,C.line,C.line);txt(s,"第03次课　学期第4周　2学时",82,345,650,38,22,C.text,true);txt(s,"系统版本 v0.2　课件版本 v1.2.0",82,397,650,34,19,C.muted);rect(s,820,340,300,170,C.white,C.line,true);txt(s,"本轮问题",850,365,240,34,20,C.purple,true,"center");txt(s,"一门课程开两个班\n学生究竟选择什么？",850,415,240,70,24,C.dark,true,"center");txt(s,"需求　模型　表　约束　验证",82,575,1030,35,22,C.purple,true);txt(s,"01 / 42",1110,670,95,18,10,C.purple,true,"right");s.speakerNotes.textFrame.setText("0—3分钟。说明本课承接第02次课的需求分析方法，本课进入数据建模。强调系统版本与课件版本不同。");}
function bulletList(s,items,x,y,w,rowH=58,size=21){items.forEach((v,i)=>{txt(s,String(i+1).padStart(2,"0"),x,y+i*rowH,48,38,18,C.purple,true,"center");txt(s,v,x+62,y+i*rowH,w-62,42,size,C.text,i===0);if(i<items.length-1)rect(s,x+62,y+(i+1)*rowH-8,w-62,1,"#E3DFF3","#E3DFF3");});}
function colsHeader(s,labels,xs,y=122){labels.forEach((v,i)=>txt(s,v,xs[i][0],y,xs[i][1],32,18,C.plum,true,i===labels.length-1?"left":"center"));}
function tableRows(s,rows,xs,y,rowH=62){rows.forEach((r,i)=>{if(i%2===0)rect(s,70,y+i*rowH-3,1110,rowH-4,C.pale2,C.pale2);r.forEach((v,j)=>txt(s,v,xs[j][0],y+i*rowH,xs[j][1],rowH-10,j===0?18:17,j===0?C.dark:C.text,j===0,j===0?"left":"center"));});}
function classBox(s,name,attrs,x,y,w,h,fill=C.white){rect(s,x,y,w,h,fill,C.line);rect(s,x,y,w,40,C.purple,C.purple);txt(s,name,x+8,y+4,w-16,32,19,C.white,true,"center");txt(s,attrs,x+16,y+50,w-32,h-60,17,C.dark);}
function callout(s,title,body,x,y,w,h,color=C.plum){rect(s,x,y,w,h,C.pale2,color,true);txt(s,title,x+20,y+12,w-40,30,19,color,true);txt(s,body,x+20,y+50,w-40,h-62,18,C.dark,false);}

cover();

{
 const s=base("本次课的学习路线","00 导入","3—7分钟。先交代本课如何落实教学周历，再进入案例。");
 const steps=[["01","旧模型为何失败"],["02","v0.1模型怎样演化"],["03","UML怎样变成表"],["04","约束怎样保护数据"],["05","运行、检查与提交"]];
 steps.forEach((v,i)=>{const x=64+i*240;ellipse(s,x,180,190,88,i===0?C.pale2:C.white,C.line);txt(s,v[0],x+15,198,40,40,20,C.purple,true,"center");txt(s,v[1],x+58,191,117,50,18,C.dark,true,"center");if(i<4)txt(s,"›",x+194,202,40,35,28,C.line,true,"center");});
 callout(s,"本课产出","简化用例、UML数据关系图、建表SQL和可复现的约束证据。",155,365,970,120,C.purple);
 txt(s,"重点在推导和验证，不要求背诵最终表结构。",160,535,960,40,22,C.plum,true,"center");
}

{
 const s=base("周历任务与课堂验收","00 导入","7—10分钟。明确本课的讲授、实践、同伴检查和提交要求。");
 colsHeader(s,["周历要求","课堂落实","下课前证据"],[[80,260],[370,430],[850,310]]);
 tableRows(s,[["实体、属性、关系","从用例识别五个业务实体","UML领域关系"],["主键、外键和约束","运行正确与错误SQL","失败结果可解释"],["从用例推导数据表","连续展示四次转换","关系模式与DDL"],["学生设计与同伴检查","三人分工、组间交换复核","检查记录与修改"]],[[80,260],[370,430],[850,310]],170,88);
 txt(s,"核心制品：requirements-v0.2.md　data-model-v0.2.md　01_schema.sql",90,565,1090,34,20,C.plum,true,"center");
}

{
 const s=base("v0.1共同基线","01 业务事实","10—13分钟。直接承接第02次课已经形成的选课系统v0.1制品，核对对象、规则和验收证据。");
 classBox(s,"Student","studentId\nstatus",120,180,250,150);
 classBox(s,"Enrollment","enrollmentId\ncreatedAt / status",515,180,250,150);
 classBox(s,"Course","courseId\nname / open / capacity",910,180,250,150);
 line(s,370,255,145,1);line(s,765,255,145,1);txt(s,"选择",405,220,80,28,17,C.purple,true,"center");txt(s,"指向",805,220,70,28,17,C.purple,true,"center");
 callout(s,"v0.1假设","学生直接选择Course。Course既表示课程定义，也被当作可选的开课对象。",180,415,920,110,C.amber);
 txt(s,"以第02次课的需求、UML与验收制品为基线；教师用统一SQL反例推动模型继续演化。",125,570,1030,34,19,C.plum,true,"center");
}

{
 const s=base("新增业务事实","01 业务事实","13—17分钟。逐条公布，不提前展示外校共享、重修和并发。");
 txt(s,"MATH101　高等数学　2026秋季",95,125,1090,42,25,C.dark,true,"center");
 const data=[["MATH101-01","张老师","周一1—2节","容量40"],["MATH101-02","李老师","周三3—4节","容量35"]];
 data.forEach((r,i)=>{const y=205+i*125;rect(s,130,y,1020,92,i===0?C.pale2:C.white,C.line,true);r.forEach((v,j)=>txt(s,v,155+j*245,y+22,215,45,j===0?21:19,j===0?C.purple:C.text,j===0,"center"));});
 callout(s,"学生操作","S001先选择01班，随后尝试选择02班。系统需要判断第二次操作是否重复。",185,495,910,95,C.red);
}

{
 const s=base("v0.1查询只能回答课程","01 业务事实","17—21分钟。运行00_v01_counterexample.sql。先让学生预测，再展示结果。");
 rect(s,75,130,555,360,C.dark,C.dark,true);txt(s,"SELECT student_id, course_id\nFROM v01_enrollment\nWHERE student_id = 'S001';",110,175,485,125,22,"#F5F7FA",false,"left",mono);txt(s,"结果：S001　MATH101",110,345,485,50,22,"#C8F0DF",true,"left",mono);txt(s,"缺少：class_id、教师、时间、容量",110,430,485,40,18,"#FFC5C9",true);
 callout(s,"无法回答的问题","S001选择01班还是02班？由哪位教师授课？何时上课？这个班还有多少名额？",700,145,440,230,C.red);
 txt(s,"结论来自可复现失败，不来自教师直接宣布。",700,455,440,55,21,C.plum,true,"center");
}

{
 const s=base("失败现象与模型根因","01 业务事实","21—25分钟。引导学生把界面问题追溯到领域模型假设。");
 colsHeader(s,["可观察失败","旧模型缺口","失效假设"],[[80,300],[430,330],[820,330]]);
 tableRows(s,[["无法显示具体教师与时间","Course没有多个开课实例","课程就是可选对象"],["两个班无法各自设容量","课程定义与班级状态混合","一门课程只有一个班"],["跨班重复无法精确判断","Enrollment缺少学期范围","重复只按courseId判断"]],[[80,300],[430,330],[820,330]],180,100);
 callout(s,"根因","业务世界出现了有独立身份和生命周期的TeachingClass，v0.1却没有这个对象。",170,520,940,80,C.plum);
}

{
 const s=base("三个候选建模方案","01 业务事实","25—33分钟。学生先投票，再从身份、重复、扩展三个维度比较。");
 colsHeader(s,["方案","怎样表示两个班","主要问题"],[[80,220],[330,360],[735,430]]);
 tableRows(s,[["A 给Course增加班号","一个Course仍只有一个班号","不能同时表示01与02班"],["B 每个班复制Course","两条Course分别代表两个班","课程名称和学分重复"],["C 新增TeachingClass","Course下创建多个实例","需要增加表和连接"]],[[80,220],[330,360],[735,430]],175,100);
 txt(s,"评价标准：事实是否完整　重复是否减少　规则是否可表达　后续是否可扩展",90,555,1090,40,20,C.plum,true,"center");
}

{
 const s=base("方案决策依据","01 业务事实","33—38分钟。解释实体判断标准，并为ADR做准备。");
 const qs=[["独立身份","01班与02班即使课程名相同，也不是同一个班"],["多个实例","一门课程在一个学期可以开多个班"],["独立属性","教师、时间、容量和状态分别变化"],["独立生命周期","教学班可以筹备、开放、关闭或取消"]];
 qs.forEach((v,i)=>{const y=135+i*100;txt(s,String(i+1).padStart(2,"0"),85,y,55,50,20,C.white,true,"center");rect(s,80,y,65,55,C.purple,C.purple,true);txt(s,v[0],180,y,210,50,21,C.dark,true);txt(s,v[1],410,y,720,50,19,C.text);});
 callout(s,"判断","TeachingClass满足实体条件。采用独立实体比给Course不断增加字段更稳定。",180,535,920,80,C.green);
}

{
 const s=base("业务决策与架构决策","01 业务事实","38—43分钟。区分业务规则决策DEC与结构设计决策ADR，二者都要有依据和验证。");
 txt(s,"DEC-001",85,130,170,34,20,C.purple,true);txt(s,"满班是否拒绝：这是产品经理确认的业务政策。",270,125,870,45,21,C.dark,true);
 txt(s,"ADR-001",85,215,170,34,20,C.purple,true);txt(s,"Course与TeachingClass分离：这是架构与数据结构决策。",270,210,870,45,21,C.dark,true);
 txt(s,"结构结果",85,300,170,34,20,C.purple,true);txt(s,"Enrollment连接Student与TeachingClass；增加表和连接。",270,295,870,45,21,C.dark,true);
 txt(s,"验证",85,385,170,34,20,C.purple,true);txt(s,"同班重复、跨班重复和错误课程/学期组合都必须失败。",270,380,870,45,21,C.dark,true);
 callout(s,"对应制品","decisions/DEC-001.md　与　decisions/ADR-001-course-vs-class.md",180,515,920,76,C.plum);
}

{
 const s=base("v0.1用例：选择课程","02 UML演化","43—46分钟。回顾需求层，不讨论Controller、Service或DAO。");
 txt(s,"学生",120,265,120,40,21,C.dark,true,"center");ellipse(s,115,210,130,130,C.white,C.line);rect(s,390,145,700,340,C.pale2,C.line,true);txt(s,"选课系统 v0.1",420,160,640,35,20,C.purple,true,"center");ellipse(s,600,260,280,110,C.white,C.line);txt(s,"选择课程",635,292,210,42,23,C.dark,true,"center");line(s,245,275,355,1,C.line);
 callout(s,"请求数据","studentId + courseId",440,525,400,62,C.amber);txt(s,"限制：用例无法指明具体教学班。",865,527,300,55,18,C.red,true,"center");
}

{
 const s=base("v0.2用例：选择教学班","02 UML演化","46—49分钟。强调用例变化来自新增业务事实。");
 txt(s,"学生",85,270,120,40,21,C.dark,true,"center");ellipse(s,80,215,130,130,C.white,C.line);rect(s,300,125,870,430,C.pale2,C.line,true);txt(s,"选课系统 v0.2",330,140,810,35,20,C.purple,true,"center");ellipse(s,400,245,250,105,C.white,C.line);txt(s,"选择教学班",438,277,175,40,22,C.dark,true,"center");ellipse(s,780,195,270,90,C.white,C.line);txt(s,"识别课程与学期",815,222,200,35,19,C.dark,true,"center");ellipse(s,780,350,270,95,C.white,C.line);txt(s,"检查同课程同学期重复",805,377,220,38,18,C.dark,true,"center");line(s,210,280,190,1);line(s,650,280,130,1,C.line,"dash");line(s,650,305,130,95,C.line,"dash");txt(s,"include",675,242,90,25,15,C.purple,true);txt(s,"include",680,375,90,25,15,C.purple,true);
 txt(s,"请求数据变为 studentId + classId。课程与学期由教学班确定。",185,595,930,34,20,C.plum,true,"center");
 txt(s,"术语：第02次课的CourseOffering与本课TeachingClass指同一概念；数据库和代码统一使用TeachingClass。",120,635,1040,28,16,C.muted,true,"center");
}

{
 const s=base("UC-002用例规约","02 UML演化","49—53分钟。解释用例图只给概貌，规约补充步骤和失败保证。");
 colsHeader(s,["项目","内容"],[[85,210],[330,815]]);
 tableRows(s,[["参与者","学生"],["前置条件","学生、课程、学期和教学班存在"],["主流程","提交classId；识别courseId与termId；检查重复；登记"],["异常流程","同课程同学期已有记录时拒绝"],["后置条件","成功新增Enrollment；失败时记录数不变"]],[[85,210],[330,815]],165,76);
 txt(s,"规约中的名词成为候选实体；步骤中的稳定事实决定关系和约束。",110,575,1060,34,20,C.plum,true,"center");
}

{
 const s=base("重复选课检查活动图","02 UML演化","53—57分钟。用活动图把BR-004转成可执行判断顺序。");
 ellipse(s,90,290,110,60,C.purple,C.purple);txt(s,"开始",112,302,65,34,18,C.white,true,"center");line(s,200,320,120,1);rect(s,320,270,230,100,C.pale2,C.line,true);txt(s,"读取TeachingClass的\ncourseId与termId",345,285,180,66,18,C.dark,true,"center");line(s,550,320,80,1);diamond(s,630,260,170,120,C.white,C.line);txt(s,"已有相同学生、课程、学期？",654,283,122,72,17,C.dark,true,"center");line(s,800,320,95,1,C.green);rect(s,895,270,235,100,"#F1FAF7",C.green,true);txt(s,"否：登记Enrollment",915,296,195,45,19,C.green,true,"center");line(s,715,380,1,90,C.red);rect(s,590,470,250,90,C.pink,C.red,true);txt(s,"是：拒绝\nDUPLICATE_COURSE_IN_TERM",610,486,210,56,17,C.red,true,"center");txt(s,"BR-004",660,570,110,30,18,C.purple,true,"center");
}

{
 const s=base("v0.2系统时序图：一次选课请求","02 UML演化","57—61分钟。系统仍作为黑盒；本课不提前引入Controller、Service或DAO。沿时间顺序核对请求、读取、判断与结果。");
 const xs=[120,470,860];[["学生",xs[0]],["选课系统",xs[1]],["数据库",xs[2]]].forEach(v=>{rect(s,v[1],130,220,54,C.pale2,C.line,true);txt(s,v[0],v[1]+10,140,200,32,20,C.dark,true,"center");line(s,v[1]+110,184,1,355,"#A99DDD","dash",1.2);});
 line(s,230,235,350,1,C.line);txt(s,"1  enroll(studentId, classId)",270,198,280,30,17,C.dark,true,"center");
 line(s,580,305,390,1,C.line);txt(s,"2  读取courseId、termId",650,268,300,30,17,C.dark,true,"center");
 line(s,970,355,-390,1,C.green);txt(s,"3  返回教学班事实",650,320,290,28,16,C.green,true,"center");
 line(s,580,415,390,1,C.line);txt(s,"4  查询同学生+课程+学期",640,378,325,30,17,C.dark,true,"center");
 line(s,970,465,-390,1,C.red);txt(s,"5  已存在 / 不存在",675,430,260,28,16,C.red,true,"center");
 line(s,580,525,-350,1,C.line);txt(s,"6  成功，或DUPLICATE_COURSE_IN_TERM",255,488,310,34,16,C.plum,true,"center");
 callout(s,"两张图各回答什么","活动图解释判断分支；时序图解释参与者之间按时间发生的消息。",345,570,590,64,C.purple);
}

{
 const s=base("v0.1领域类图","02 UML演化","57—59分钟。确认旧模型只有三个实体，Course承担了过多责任。");
 classBox(s,"Student","studentId\nstatus",105,190,250,150);classBox(s,"Enrollment","enrollmentId\ncreatedAt / status",510,190,260,150);classBox(s,"Course","courseId\nname / open / capacity",920,190,250,150);
 line(s,355,265,155,1);line(s,770,265,150,1);txt(s,"1",370,230,30,25,16,C.plum,true);txt(s,"0..*",465,230,45,25,16,C.plum,true);txt(s,"0..*",775,230,45,25,16,C.plum,true);txt(s,"1",890,230,30,25,16,C.plum,true);
 callout(s,"结构缺口","没有TeachingClass，也没有AcademicTerm。Enrollment无法表示学生选择的具体开课实例。",175,455,930,100,C.red);
}

{
 const s=base("模型差异：v0.1与v0.2","02 UML演化","59—62分钟。要求学生用保留、删除、新增和修改描述模型演化。");
 colsHeader(s,["变化类型","元素","原因"],[[85,200],[330,320],[690,470]]);
 tableRows(s,[["保留","Student、Course","Course保留courseId与name"],["新增","TeachingClass、AcademicTerm","表达开课实例与时间边界"],["修改","Enrollment关联对象","从Course改为TeachingClass"],["迁移","open、capacity","从Course移到TeachingClass"],["新增属性","teacherName、scheduleText","由本轮新事实引入"]],[[85,200],[330,320],[690,470]],165,76);
}

{
 const s=base("规则继承与细化：不是推倒重来","02 UML演化","65—69分钟。逐条说明旧规则怎样保留、迁移或细化；规则编号在需求、模型、SQL和验收中保持稳定。");
 colsHeader(s,["规则","v0.2处理","结构或验收落点"],[[80,190],[300,450],[790,380]]);
 tableRows(s,[["BR-001","学生必须处于可选课状态","Student.status；服务层检查"],["BR-002","开放规则迁移到TeachingClass","TeachingClass.status"],["BR-003","容量迁移到TeachingClass","capacity与人数检查"],["BR-004","细化为同学生+课程+学期不可重复","组合UNIQUE；AC-005"],["BR-005/006","班级属于课程与学期；冗余值须一致","NOT NULL FK；复合FK"]],[[80,190],[300,450],[790,380]],145,82);
}

{
 const s=base("v0.2领域类图","02 UML演化","62—68分钟。逐条核对关系和多重性，不把最终图当作装饰。");
 classBox(s,"Course","courseId\ncourseName",75,150,230,135);classBox(s,"AcademicTerm","termId\nstartDate / endDate",75,390,230,145);classBox(s,"TeachingClass","classId\nteacherName\nscheduleText\ncapacity / status",440,235,260,210,C.pale2);classBox(s,"Student","studentId\nstatus",935,150,230,135);classBox(s,"Enrollment","enrollmentId\nenrolledAt",935,390,230,145);
 line(s,305,220,135,90);line(s,305,460,135,-90);line(s,700,355,235,105);line(s,1050,285,1,105);txt(s,"1　　　　0..*",305,250,135,24,16,C.plum,true,"center");txt(s,"1　　　　0..*",305,410,135,24,16,C.plum,true,"center");txt(s,"1　　　　0..*",740,410,180,24,16,C.plum,true,"center");txt(s,"1 / 0..*",1060,320,90,24,16,C.plum,true,"center");
 txt(s,"模型源文件：模型/domain-v0.2.puml",370,595,540,28,18,C.plum,true,"center");
}

{
 const s=base("从用例文本发现候选对象","03 数据建模","68—71分钟。先找需要长期保存且可独立识别的名词，再验证其身份和生命周期。");
 rect(s,75,125,1130,70,C.pale,C.line,true);txt(s,"“S001在2026秋季选择MATH101-01；该班由张老师授课，容量40。”",100,138,1080,42,21,C.dark,true,"center");
 const vals=[["S001","Student","独立身份"],["2026秋季","AcademicTerm","明确时间边界"],["MATH101","Course","稳定课程定义"],["MATH101-01","TeachingClass","开课实例"],["选择结果","Enrollment","发生过的业务事实"]];
 vals.forEach((v,i)=>{const x=75+i*230;rect(s,x,265,200,150,i%2?C.white:C.pale2,C.line,true);txt(s,v[0],x+15,285,170,34,18,C.purple,true,"center");txt(s,v[1],x+15,335,170,34,19,C.dark,true,"center");txt(s,v[2],x+15,377,170,28,16,C.muted,false,"center");});
 txt(s,"“选择”“查看”是行为；“周一1—2节”先作为TeachingClass属性。",130,520,1020,38,20,C.plum,true,"center");
}

{
 const s=base("实体、属性、行为和值对象","03 数据建模","71—74分钟。通过反例避免机械地把每个名词建成表。");
 colsHeader(s,["候选内容","本轮分类","判断依据"],[[80,280],[400,260],[700,455]]);
 tableRows(s,[["TeachingClass","实体","有classId、多个实例和独立状态"],["teacherName","属性","依附教学班，本轮不管理教师生命周期"],["选择教学班","行为","改变系统状态，不单独建表"],["学期日期范围","AcademicTerm的属性","起止日期共同描述学期"],["选课按钮","排除","界面元素，不是业务对象"]],[[80,280],[400,260],[700,455]],165,76);
}

{
 const s=base("Course与TeachingClass的职责","03 数据建模","74—76分钟。用稳定性判断属性归属。");
 rect(s,100,145,470,350,C.pale2,C.line,true);txt(s,"Course",125,170,420,40,26,C.purple,true,"center");txt(s,"courseId\ncourseName\n学分（后续可加）",150,245,370,145,22,C.dark,false,"center");txt(s,"不同学期保持相对稳定",145,425,380,35,18,C.muted,true,"center");
 rect(s,710,145,470,350,C.white,C.line,true);txt(s,"TeachingClass",735,170,420,40,26,C.purple,true,"center");txt(s,"classId\nteacherName\nscheduleText\ncapacity / status",760,235,370,175,22,C.dark,false,"center");txt(s,"每次开课分别变化",755,425,380,35,18,C.muted,true,"center");
 txt(s,"属性放错对象会导致复制、更新不一致和无法表达多个实例。",125,555,1030,38,21,C.plum,true,"center");
}

{
 const s=base("AcademicTerm是业务实体","03 数据建模","76—78分钟。解释时间边界为什么需要统一身份。");
 bulletList(s,["重复规则需要统一的学期范围","多个教学班共享同一学期定义","起止日期和状态需要集中校验","后续共享协议与重修仍会引用学期"],90,135,700,82,20);
 callout(s,"字符串风险","若各表分别写“2026秋”“2026-FALL”“2026秋季”，连接和校验会产生歧义。",840,175,330,245,C.red);
 txt(s,"term_id统一引用；term_name用于显示；start_date和end_date用于时间校验。",135,555,1010,38,20,C.plum,true,"center");
}

{
 const s=base("Enrollment是关联实体","03 数据建模","78—80分钟。关联实体既连接双方，也保存关系本身的事实。");
 classBox(s,"Student","studentId",110,230,220,100);classBox(s,"Enrollment","enrollmentId\nenrolledAt",520,210,250,140,C.pale2);classBox(s,"TeachingClass","classId",950,230,220,100);line(s,330,280,190,1);line(s,770,280,180,1);
 txt(s,"一名学生可有多条",325,235,190,28,16,C.plum,true,"center");txt(s,"一个班可有多条",775,235,170,28,16,C.plum,true,"center");
 callout(s,"独立生命周期","选课可以创建、取消、完成，并在后续保存成绩和审计信息。",225,440,830,92,C.green);
}

{
 const s=base("关系基数来自业务规则","03 数据建模","80—83分钟。读图时同时从两个方向说完整句子。");
 colsHeader(s,["关系","从左到右","从右到左"],[[80,310],[420,350],[810,350]]);
 tableRows(s,[["Course与TeachingClass","一门课程可开0到多个班","一个班必须属于1门课程"],["AcademicTerm与TeachingClass","一个学期可有0到多个班","一个班必须属于1个学期"],["Student与Enrollment","一名学生可有0到多条记录","一条记录必须属于1名学生"],["TeachingClass与Enrollment","一个班可有0到多条记录","一条记录必须属于1个班"]],[[80,310],[420,350],[810,350]],170,88);
 txt(s,"“0”表示关系可以暂时不存在；“1”通常落实为NOT NULL外键。",130,560,1020,38,20,C.plum,true,"center");
}

{
 const s=base("可选性如何进入数据库","03 数据建模","83—85分钟。让学生把UML的1和0..1转换为NULL规则。");
 const ex=[["TeachingClass必须属于Course","course_id NOT NULL + FOREIGN KEY",C.green],["TeachingClass必须属于AcademicTerm","term_id NOT NULL + FOREIGN KEY",C.green],["尚未评分的Enrollment可以没有成绩","final_score可为NULL，留到后续版本",C.amber],["不存在的Course不能被TeachingClass引用","FOREIGN KEY拒绝孤儿记录",C.red]];
 ex.forEach((v,i)=>{const y=140+i*100;rect(s,85,y,1090,72,i%2?C.white:C.pale2,C.line,true);txt(s,v[0],110,y+10,470,50,19,C.dark,true);txt(s,v[1],620,y+10,520,50,19,v[2],true);});
}

{
 const s=base("概念、逻辑与物理模型","03 数据建模","85—88分钟。区分评审对象，避免过早争论VARCHAR长度。");
 const levels=[["概念模型","业务实体与关系","业务教师确认Course与TeachingClass区别"],["逻辑模型","属性、主键、外键、规范化","开发者确认关系模式"],["物理模型","PostgreSQL类型、约束和索引","数据库执行DDL"]];
 levels.forEach((v,i)=>{const y=155+i*135;rect(s,95,y,1090,105,i===0?C.pale2:C.white,C.line,true);txt(s,v[0],120,y+25,200,45,23,C.purple,true,"center");txt(s,v[1],355,y+20,330,55,20,C.dark,true,"center");txt(s,v[2],720,y+15,430,65,18,C.text,false,"center");});
}

{
 const s=base("领域模型到ER模型","04 关系表","88—90分钟。说明领域对象关注业务语言，ER模型准备进入持久化结构。");
 classBox(s,"领域类","TeachingClass\nclassId\nteacherName\ncapacity",100,190,300,190);txt(s,"转换规则",485,230,240,35,21,C.plum,true,"center");txt(s,"保留身份\n选择持久化属性\n明确关系基数",490,285,230,105,19,C.text,false,"center");classBox(s,"ER实体","teaching_class\nclass_id (PK)\nteacher_name\ncapacity",830,190,320,190,C.pale2);line(s,400,285,85,1);line(s,725,285,105,1);
 callout(s,"暂不转换","用例中的“提交”“检查”是行为，不会因为出现在需求中就自动变成表。",190,485,900,88,C.amber);
}

{
 const s=base("一对多关系的表映射","04 关系表","90—92分钟。用Course与TeachingClass完成第一次实际映射。");
 classBox(s,"Course","course_id PK\ncourse_name",120,190,280,140);classBox(s,"TeachingClass","class_id PK\ncourse_id FK\nterm_id FK",850,180,300,165,C.pale2);line(s,400,260,450,1);txt(s,"1　　　　　　　　　　　　　　　　　0..*",435,220,380,28,17,C.plum,true,"center");
 rect(s,175,430,930,105,C.yellow,C.amber,true);txt(s,"映射规则",205,447,170,32,20,C.amber,true);txt(s,"一方Course的主键进入多方TeachingClass，成为NOT NULL外键course_id。",390,440,680,58,20,C.dark,true,"center");
 txt(s,"删除课程前，数据库必须处理仍引用它的教学班。",180,575,920,30,19,C.red,true,"center");
}

{
 const s=base("多对多关系的表映射","04 关系表","92—94分钟。解释为什么Student与TeachingClass之间需要Enrollment。");
 classBox(s,"Student","student_id PK",90,180,250,105);classBox(s,"Enrollment","enrollment_id PK\nstudent_id FK\nclass_id FK",500,165,280,145,C.pale2);classBox(s,"TeachingClass","class_id PK",940,180,250,105);line(s,340,235,160,1);line(s,780,235,160,1);
 txt(s,"1　　　　0..*",345,200,150,25,16,C.plum,true,"center");txt(s,"0..*　　　　1",785,200,150,25,16,C.plum,true,"center");
 callout(s,"关联表还能保存","enrolled_at、状态以及后续成绩。多对多关系因此获得自己的业务信息。",200,430,880,95,C.green);
}

{
 const s=base("v0.2完整关系模式","04 关系表","94—97分钟。按依赖方向阅读，不要求学生一次记住全部字段。");
 const boxes=[["student","student_id PK",65,140],["course","course_id PK",65,300],["academic_term","term_id PK",65,460],["teaching_class","class_id PK\ncourse_id FK\nterm_id FK",440,220],["enrollment","enrollment_id PK\nstudent_id FK\nclass_id + course_id + term_id FK\nstudent_id + course_id + term_id UNIQUE",830,220]];
 boxes.forEach((v,i)=>classBox(s,v[0],v[1],v[2],v[3],i<3?250:i===3?270:365,i<3?105:i===3?170:230,i===4?C.pale2:C.white));
 line(s,315,350,125,-45);line(s,315,510,125,-105);line(s,710,305,120,1);line(s,315,190,515,200);
 txt(s,"复合外键控制冗余一致性；组合唯一约束表达同课程同学期重复。",260,615,760,30,18,C.plum,true,"center");
}

{
 const s=base("回归验收与制品追溯","04 关系表","97—101分钟。旧能力必须继续通过，新事实必须有新增证据。随机抽一行，让学生从业务事实追到SQL脚本。");
 colsHeader(s,["验收","预期","规则 → UML/结构 → 证据"],[[75,150],[235,230],[500,680]]);
 tableRows(s,[["AC-001","正常选课成功","主流程 → Enrollment → 03_model_checks.sql"],["AC-002","满班被拒绝","BR-003 → capacity → 服务层验收"],["AC-003","关闭班被拒绝","BR-002 → status → 服务层验收"],["AC-004","同班重复失败","BR-004 → UNIQUE → 04_negative_same_class.sql"],["AC-005","跨班重复失败","BR-004 → 组合UNIQUE → 05_negative_cross_class.sql"],["AC-006","错误组合失败","BR-006 → 复合FK → 06_negative_fk.sql"]],[[75,150],[235,230],[500,680]],135,72);
 txt(s,"追溯链断裂，就无法说明“为什么有这个字段/约束”，也无法证明模型真的保护了规则。",130,585,1020,38,19,C.plum,true,"center");
}

{
 const s=base("DDL建立顺序","04 关系表","97—100分钟。先建被引用表，删除时反向；Schema、Seed和Checks分离。");
 const order=[["1","student / course / academic_term"],["2","teaching_class"],["3","enrollment"],["4","indexes"],["5","seed与checks"]];
 order.forEach((v,i)=>{const x=70+i*238;ellipse(s,x,230,190,90,i<3?C.pale2:C.white,C.line);txt(s,v[0],x+15,250,45,40,20,C.purple,true,"center");txt(s,v[1],x+60,245,115,48,17,C.dark,true,"center");if(i<4)txt(s,"›",x+194,250,34,35,28,C.line,true,"center");});
 rect(s,140,425,1000,115,C.dark,C.dark,true);txt(s,"01_schema.sql　建立结构\n02_seed.sql　准备示例数据\n03_checks.sql　查询正常结果",175,447,930,72,20,"#F5F7FA",false,"center",mono);
}

{
 const s=base("主键保护实体身份","05 约束验证","100—102分钟。用没有主键的反例解释重复行和误更新。");
 rect(s,80,145,520,340,C.pink,C.red,true);txt(s,"没有PRIMARY KEY",110,170,460,36,22,C.red,true,"center");txt(s,"student_id　student_name\nS001　　　 张同学\nS001　　　 张同学",135,240,410,130,22,C.dark,false,"left",mono);txt(s,"更新S001可能同时修改两行",125,410,430,35,19,C.red,true,"center");
 rect(s,680,145,520,340,"#F1FAF7",C.green,true);txt(s,"student_id PRIMARY KEY",710,170,460,36,22,C.green,true,"center");txt(s,"每行具有唯一、非空、稳定身份\n其他表可以可靠引用\n重复S001会被拒绝",735,245,410,150,21,C.dark,false,"center");
 txt(s,"主键解决身份问题，不负责所有业务重复规则。",170,555,940,35,20,C.plum,true,"center");
}

{
 const s=base("外键保护引用完整性","05 约束验证","102—104分钟。解释孤儿记录以及连接查询为何会悄悄丢数据。");
 rect(s,80,145,500,330,C.pink,C.red,true);txt(s,"没有FOREIGN KEY",110,170,440,35,22,C.red,true,"center");txt(s,"enrollment.class_id = X999\n但teaching_class中没有X999",125,245,410,80,21,C.dark,false,"center",mono);txt(s,"连接查询找不到教学班\n历史事实成为孤儿",125,360,410,70,20,C.red,true,"center");
 rect(s,700,145,500,330,"#F1FAF7",C.green,true);txt(s,"FOREIGN KEY",730,170,440,35,22,C.green,true,"center");txt(s,"插入前确认目标存在\n删除父记录时保持历史一致\n不能替代业务唯一约束",745,245,410,155,21,C.dark,false,"center");
}

{
 const s=base("同班唯一仍会漏掉跨班重复","05 约束验证","104—106分钟。运行同班与跨班两个失败脚本前，先让学生判断。");
 rect(s,85,135,1110,68,C.pale,C.line,true);txt(s,"错误约束：UNIQUE(student_id, class_id)",120,148,1040,40,23,C.red,true,"center",mono);
 colsHeader(s,["已有记录","尝试插入","错误约束结果","业务结果"],[[80,300],[395,300],[710,210],[940,220]],240);
 tableRows(s,[["S001 + MATH101-01","S001 + MATH101-01","拒绝","正确"],["S001 + MATH101-01","S001 + MATH101-02","允许","错误"]],[[80,300],[395,300],[710,210],[940,220]],285,100);
 callout(s,"遗漏范围","class_id不同，但course_id和term_id相同。重复规则的业务范围比教学班更大。",185,520,910,76,C.red);
}

{
 const s=base("组合唯一约束与受控冗余","05 约束验证","106—109分钟。解释为什么需要冗余，以及怎样用复合外键控制风险。");
 rect(s,70,135,1140,105,C.dark,C.dark,true);txt(s,"UNIQUE (student_id, course_id, term_id)",105,155,1070,55,24,"#F5F7FA",true,"center",mono);
 txt(s,"问题",90,285,150,34,20,C.red,true);txt(s,"Enrollment原本只有class_id，无法直接建立该唯一约束。",255,280,900,45,20,C.dark,true);
 txt(s,"处理",90,365,150,34,20,C.green,true);txt(s,"冗余保存course_id和term_id，直接表达业务唯一范围。",255,360,900,45,20,C.dark,true);
 txt(s,"控制",90,445,150,34,20,C.purple,true);txt(s,"FOREIGN KEY(class_id, course_id, term_id)保证冗余值与教学班一致。",255,440,900,45,19,C.dark,true, "left", mono);
 txt(s,"冗余不是随意复制；它必须有业务目的，并由约束保持一致。",150,565,980,34,20,C.plum,true,"center");
}

{
 const s=base("索引支持常用查询","05 约束验证","109—111分钟。运行07_query_plan.sql。说明小数据量可能仍使用顺序扫描。");
 colsHeader(s,["查询问题","建议索引","代价"],[[80,400],[510,390],[930,230]]);
 tableRows(s,[["查某课程某学期的教学班","teaching_class(course_id, term_id)","写入和存储增加"],["统计某教学班选课人数","enrollment(class_id)","维护索引需要时间"],["检查同课程同学期重复","UNIQUE自动提供相应结构","首先表达业务约束"]],[[80,400],[510,390],[930,230]],175,105);
 callout(s,"边界","索引提高访问速度，但不能替代主键、外键、CHECK或业务唯一约束。",185,535,910,68,C.amber);
}

{
 const s=base("教师SQL演示清单","06 实践提交","111—113分钟。演示时逐个脚本运行，失败脚本不要批量执行。");
 const files=[["00_v01_counterexample.sql","旧模型只能查到Course"],["01_schema.sql + 02_seed.sql","建立v0.2并准备两个班"],["03_checks.sql","查看正常数据"],["04_negative_same_class.sql","同班重复失败"],["05_negative_cross_class.sql","跨班重复失败"],["06_negative_fk.sql","错误组合外键失败"],["07_query_plan.sql","观察查询计划"]];
 files.forEach((v,i)=>{const y=120+i*70;txt(s,String(i+1).padStart(2,"0"),75,y,48,36,18,C.purple,true,"center");txt(s,v[0],145,y,430,38,17,C.dark,true,"left",mono);txt(s,v[1],610,y,540,38,18,i<3?C.text:C.red,i>=3);});
}

{
 const s=base("三人小组课堂任务","06 实践提交","113—116分钟。实际小组活动从100分钟开始，本页用于明确岗位交付与抽问。");
 const roles=[["A 产品经理＋测试","定义BR-004；准备正常与失败数据","解释为什么跨班重复应拒绝",C.purple],["B 需求分析师＋架构师","修改用例；绘制模型差异和关系模式","解释UML如何演化",C.green],["C 项目经理＋程序员","编写并运行SQL；整理执行记录","解释一个约束的作用",C.amber]];
 roles.forEach((v,i)=>{const y=140+i*125;rect(s,75,y,1110,98,i%2?C.white:C.pale2,C.line,true);rect(s,90,y+18,275,55,v[3],v[3],true);txt(s,v[0],105,y+25,245,40,18,C.white,true,"center");txt(s,v[1],400,y+10,420,70,18,C.dark,true,"center");txt(s,v[2],850,y+10,300,70,17,v[3],true,"center");});
 callout(s,"本次轮换","成员1：A→B　成员2：B→C　成员3：C→A；下一实践继续顺时针轮换。",215,525,850,82,C.plum);
}

{
 const s=base("组间同伴检查","06 实践提交","116—118分钟。交换模型与SQL，留下检查意见和修改证据。");
 const checks=[["需求","选择对象是否为TeachingClass；重复范围是否明确"],["UML","Course、Term、TeachingClass、Enrollment关系是否一致"],["SQL","主键、外键、NOT NULL和UNIQUE是否保护对应规则"],["运行","同班、跨班和错误外键是否真的失败"],["修改","记录发现的问题和修改后Commit"]];
 checks.forEach((v,i)=>{const y=130+i*86;txt(s,v[0],90,y,145,45,20,C.purple,true,"center");txt(s,v[1],270,y,870,45,19,C.dark,i===3);if(i<4)rect(s,270,y+60,870,1,"#E3DFF3","#E3DFF3");});
 txt(s,"制品：同伴检查表.md或peer-review-v0.2.md",240,580,800,30,18,C.plum,true,"center");
}

{
 const s=base("GitHub提交与退出标准","06 实践提交","118—120分钟。抽问一名成员，再明确课后提交。Issue、分支和PR不在本页设为必交。");
 rect(s,55,115,610,455,C.dark,C.dark,true);txt(s,"docs/\n├── decisions/{DEC-001.md, ADR-001-*.md}\n├── requirements/{requirements-v0.1.md, v0.2.md}\n├── models/{usecase, activity, sequence, domain, relational}.puml\n├── reviews/peer-review-v0.2.md\n└── iterations/{v0.1.md, v0.2.md}\ndatabase/{01_schema.sql, 02_seed.sql, 03_model_checks.sql}\nREADME.md",78,135,565,360,15,"#F5F7FA",false,"left",mono);txt(s,"标签 p1-iter-2-class-term",100,520,520,30,17,"#C9BFFF",true,"center");
 txt(s,"退出前能够",715,130,430,35,22,C.plum,true,"center");bulletList(s,["说明Course与TeachingClass区别","从用例指出五个实体","解释一个主键和一个外键","证明跨班重复被拒绝","指出本组同伴检查修改"],695,190,500,66,18);
 txt(s,"下一轮才引入外校学生与共享协议。",690,580,420,30,18,C.red,true,"center");
 txt(s,"Issue、分支和PR可作为过程证据，但本次不设为必交。",690,615,440,28,16,C.muted,true,"center");
}

if (page !== 42) throw new Error(`Expected 42 slides, got ${page}`);
if (process.env.INSPECT_GEOMETRY === "1") {
  const snapshot = await deck.inspect({kind:"shape,textbox",include:"id,slide,position,text",maxChars:500000});
  await fs.writeFile(path.join(buildDir,"geometry.ndjson"),snapshot.ndjson);
  console.log("geometry written");
  process.exit(0);
}
await fs.mkdir(buildDir,{recursive:true});
await fs.mkdir(outputDir,{recursive:true});
const candidatePath=path.join(buildDir,"candidate.pptx");
await (await PresentationFile.exportPptx(deck)).save(candidatePath);
const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir,"container_tools/artifact_tool_utils.mjs")).href);
await finalizePresentation({
  workspaceDir: lessonDir,
  candidatePath,
  finalPath,
  explicitTotalSlideCount: 42,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  pythonExecutable: python,
  integrityValidatorPath: path.join(skillDir,"container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(skillDir,"container_tools/inspect_presentation_layout_geometry.py"),
  layoutArgs:["--expected-slide-size-emu","12192000,6858000","--validate-bullet-geometry","--validate-heading-fit"],
  verifyArtifactToolImport:true,
  receiptPath:path.join(buildDir,"validation.json")
});
console.log(finalPath);
